export interface MediaIndexV1 {
    height?:    number;
    mimeType?:  string;
    ownerId:    number;
    ownerType:  OwnerType;
    path?:      string;
    remoteId?:  string;
    remoteUrl?: string;
    sha256?:    string;
    size?:      number;
    status:     Status;
    variant:    string;
    width?:     number;
    [property: string]: any;
}

export enum OwnerType {
    Comment = "comment",
    Post = "post",
}

export enum Status {
    Available = "available",
    Missing = "missing",
}
