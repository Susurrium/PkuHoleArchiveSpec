const SIGNATURE = Object.freeze({ central: 0x02014b50, end: 0x06054b50, local: 0x04034b50 });

let crcTable;

function crc32(bytes) {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let value = 0; value < 256; value += 1) {
      let crc = value;
      for (let bit = 0; bit < 8; bit += 1) crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
      crcTable[value] = crc >>> 0;
    }
  }
  let crc = 0xffffffff;
  for (const value of bytes) crc = crcTable[(crc ^ value) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function safeName(name) {
  const normalized = name.replaceAll('\\', '/');
  if (!normalized || normalized.startsWith('/') || normalized.split('/').includes('..')) {
    throw new Error(`unsafe ZIP entry ${name}`);
  }
  return normalized;
}

export function readStoredZIP(input) {
  const bytes = Buffer.isBuffer(input) ? input : Buffer.from(input);
  let endOffset = -1;
  for (let offset = bytes.length - 22; offset >= Math.max(0, bytes.length - 65_557); offset -= 1) {
    if (bytes.readUInt32LE(offset) === SIGNATURE.end) {
      endOffset = offset;
      break;
    }
  }
  if (endOffset < 0) throw new Error('ZIP end record is missing');
  const entryCount = bytes.readUInt16LE(endOffset + 10);
  let centralOffset = bytes.readUInt32LE(endOffset + 16);
  const entries = new Map();

  for (let index = 0; index < entryCount; index += 1) {
    if (bytes.readUInt32LE(centralOffset) !== SIGNATURE.central) throw new Error('ZIP central directory is corrupt');
    const method = bytes.readUInt16LE(centralOffset + 10);
    const checksum = bytes.readUInt32LE(centralOffset + 16);
    const compressedSize = bytes.readUInt32LE(centralOffset + 20);
    const uncompressedSize = bytes.readUInt32LE(centralOffset + 24);
    const nameLength = bytes.readUInt16LE(centralOffset + 28);
    const extraLength = bytes.readUInt16LE(centralOffset + 30);
    const commentLength = bytes.readUInt16LE(centralOffset + 32);
    const localOffset = bytes.readUInt32LE(centralOffset + 42);
    const name = safeName(bytes.subarray(centralOffset + 46, centralOffset + 46 + nameLength).toString('utf8'));
    if (entries.has(name)) throw new Error(`duplicate ZIP entry ${name}`);
    if (method !== 0 || compressedSize !== uncompressedSize) throw new Error(`ZIP fixture entry ${name} must use STORE`);
    if (bytes.readUInt32LE(localOffset) !== SIGNATURE.local) throw new Error(`ZIP local header for ${name} is corrupt`);
    const localNameLength = bytes.readUInt16LE(localOffset + 26);
    const localExtraLength = bytes.readUInt16LE(localOffset + 28);
    const dataOffset = localOffset + 30 + localNameLength + localExtraLength;
    const data = bytes.subarray(dataOffset, dataOffset + compressedSize);
    if (data.length !== compressedSize || crc32(data) !== checksum) throw new Error(`ZIP fixture entry ${name} failed CRC validation`);
    entries.set(name, data);
    centralOffset += 46 + nameLength + extraLength + commentLength;
  }
  return entries;
}
