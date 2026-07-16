// Code generated from JSON Schema using quicktype. DO NOT EDIT.
// To parse and unparse this JSON data, add this code to your project and do:
//
//    mediaIndexV1, err := UnmarshalMediaIndexV1(bytes)
//    bytes, err = mediaIndexV1.Marshal()

package mediaindexv1

import "encoding/json"

type MediaIndexV1 []MediaIndexV1Element

func UnmarshalMediaIndexV1(data []byte) (MediaIndexV1, error) {
	var r MediaIndexV1
	err := json.Unmarshal(data, &r)
	return r, err
}

func (r *MediaIndexV1) Marshal() ([]byte, error) {
	return json.Marshal(r)
}

type MediaIndexV1Element struct {
	Height    *int64    `json:"height,omitempty"`
	MIMEType  *string   `json:"mimeType,omitempty"`
	OwnerID   int64     `json:"ownerId"`
	OwnerType OwnerType `json:"ownerType"`
	Path      *string   `json:"path,omitempty"`
	RemoteID  *string   `json:"remoteId,omitempty"`
	RemoteURL *string   `json:"remoteUrl,omitempty"`
	Sha256    *string   `json:"sha256,omitempty"`
	Size      *int64    `json:"size,omitempty"`
	Status    Status    `json:"status"`
	Variant   string    `json:"variant"`
	Width     *int64    `json:"width,omitempty"`
}

type OwnerType string

const (
	Comment OwnerType = "comment"
	Post    OwnerType = "post"
)

type Status string

const (
	Available Status = "available"
	Missing   Status = "missing"
)
