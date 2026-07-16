export interface ArchiveV2 {
    data:     PkuHoleArchiveV2DataJSON;
    manifest: PkuHoleArchiveV2ManifestJSON;
}

export interface PkuHoleArchiveV2DataJSON {
    items: DataV2Schema[];
}

export interface DataV2Schema {
    comments:        Comment[];
    extensions?:     { [key: string]: any };
    fetchStatus:     FetchStatus;
    hole:            Hole;
    pid:             string;
    source:          Source;
    studioMetadata?: PkuHoleStudioMetadataExtensionV1;
    studioSources?:  PkuHoleStudioSourcesExtensionV1[];
    [property: string]: any;
}

export interface Comment {
    cid:  number | string;
    pid?: number | string;
    [property: string]: any;
}

export enum FetchStatus {
    Ok = "ok",
    Partial = "partial",
}

export interface Hole {
    pid: number | string;
    [property: string]: any;
}

export enum Source {
    Explicit = "explicit",
    Followed = "followed",
    LegacyV1 = "legacy-v1",
    Referenced = "referenced",
}

export interface PkuHoleStudioMetadataExtensionV1 {
    commentNotes?: { [key: string]: string };
    note?:         string;
    tags?:         Tag[];
}

export interface Tag {
    color?: string;
    name:   string;
}

export interface PkuHoleStudioSourcesExtensionV1 {
    contextOnly?: boolean;
    source:       Source;
    sourceRef?:   string;
}

export interface PkuHoleArchiveV2ManifestJSON {
    complete:            boolean;
    counts:              Counts;
    dateRange?:          DateRange | null;
    errors:              { [key: string]: any }[];
    exportedAt:          string;
    extensions?:         { [key: string]: Extension };
    producer?:           Producer;
    requiredExtensions?: string[];
    runId:               string;
    schemaVersion:       number;
    scope:               Scope;
    specVersion?:        string;
    toolVersion:         string;
    [property: string]: any;
}

export interface Counts {
    comments?:      number;
    expectedHoles?: number | null;
    exportedHoles?: number;
    failed?:        number;
    localNotes?:    number;
    localTags?:     number;
    media?:         number;
    missingMedia?:  number;
    [property: string]: any;
}

export interface DateRange {
    earliest: string;
    latest:   string;
}

export interface Extension {
    required?: boolean;
    version:   number;
    [property: string]: any;
}

export interface Producer {
    name:     string;
    version?: string;
}

export interface Scope {
    bookmarkId?: null | string;
    endDate?:    null | string;
    pids?:       string[];
    startDate?:  null | string;
    type?:       string;
    scope?:      ManifestV2Schema;
    [property: string]: any;
}

export interface ManifestV2Schema {
    bookmarkId?: null | string;
    endDate?:    null | string;
    pids?:       string[];
    startDate?:  null | string;
    type:        string;
    [property: string]: any;
}
