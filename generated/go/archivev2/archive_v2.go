// Code generated from JSON Schema using quicktype. DO NOT EDIT.
// To parse and unparse this JSON data, add this code to your project and do:
//
//    archiveV2, err := UnmarshalArchiveV2(bytes)
//    bytes, err = archiveV2.Marshal()

package archivev2

import "bytes"
import "errors"

import "encoding/json"

func UnmarshalArchiveV2(data []byte) (ArchiveV2, error) {
	var r ArchiveV2
	err := json.Unmarshal(data, &r)
	return r, err
}

func (r *ArchiveV2) Marshal() ([]byte, error) {
	return json.Marshal(r)
}

type ArchiveV2 struct {
	Data     PkuHoleArchiveV2DataJSON     `json:"data"`
	Manifest PkuHoleArchiveV2ManifestJSON `json:"manifest"`
}

type PkuHoleArchiveV2DataJSON struct {
	Items []DataV2Schema `json:"items"`
}

type DataV2Schema struct {
	Comments       []Comment                         `json:"comments"`
	Extensions     map[string]interface{}            `json:"extensions,omitempty"`
	FetchStatus    FetchStatus                       `json:"fetchStatus"`
	Hole           Hole                              `json:"hole"`
	PID            string                            `json:"pid"`
	Source         Source                            `json:"source"`
	StudioMetadata *PkuHoleStudioMetadataExtensionV1 `json:"studioMetadata,omitempty"`
	StudioSources  []PkuHoleStudioSourcesExtensionV1 `json:"studioSources,omitempty"`
}

type Comment struct {
	Cid *Cid `json:"cid"`
	PID *Cid `json:"pid"`
}

type Hole struct {
	PID *Cid `json:"pid"`
}

type PkuHoleStudioMetadataExtensionV1 struct {
	CommentNotes map[string]string `json:"commentNotes,omitempty"`
	Note         *string           `json:"note,omitempty"`
	Tags         []Tag             `json:"tags,omitempty"`
}

type Tag struct {
	Color *string `json:"color,omitempty"`
	Name  string  `json:"name"`
}

type PkuHoleStudioSourcesExtensionV1 struct {
	ContextOnly *bool   `json:"contextOnly,omitempty"`
	Source      Source  `json:"source"`
	SourceRef   *string `json:"sourceRef,omitempty"`
}

type PkuHoleArchiveV2ManifestJSON struct {
	Complete           bool                     `json:"complete"`
	Counts             Counts                   `json:"counts"`
	DateRange          *DateRange               `json:"dateRange"`
	Errors             []map[string]interface{} `json:"errors"`
	ExportedAt         string                   `json:"exportedAt"`
	Extensions         map[string]Extension     `json:"extensions,omitempty"`
	Producer           *Producer                `json:"producer,omitempty"`
	RequiredExtensions []string                 `json:"requiredExtensions,omitempty"`
	RunID              string                   `json:"runId"`
	SchemaVersion      float64                  `json:"schemaVersion"`
	Scope              Scope                    `json:"scope"`
	SpecVersion        *string                  `json:"specVersion,omitempty"`
	ToolVersion        string                   `json:"toolVersion"`
}

type Counts struct {
	Comments      *int64 `json:"comments,omitempty"`
	ExpectedHoles *int64 `json:"expectedHoles"`
	ExportedHoles *int64 `json:"exportedHoles,omitempty"`
	Failed        *int64 `json:"failed,omitempty"`
	LocalNotes    *int64 `json:"localNotes,omitempty"`
	LocalTags     *int64 `json:"localTags,omitempty"`
	Media         *int64 `json:"media,omitempty"`
	MissingMedia  *int64 `json:"missingMedia,omitempty"`
}

type DateRange struct {
	Earliest string `json:"earliest"`
	Latest   string `json:"latest"`
}

type Extension struct {
	Required *bool `json:"required,omitempty"`
	Version  int64 `json:"version"`
}

type Producer struct {
	Name    string  `json:"name"`
	Version *string `json:"version,omitempty"`
}

type Scope struct {
	BookmarkID *string           `json:"bookmarkId"`
	EndDate    *string           `json:"endDate"`
	Pids       []string          `json:"pids,omitempty"`
	StartDate  *string           `json:"startDate"`
	Type       *string           `json:"type,omitempty"`
	Scope      *ManifestV2Schema `json:"scope,omitempty"`
}

type ManifestV2Schema struct {
	BookmarkID *string  `json:"bookmarkId"`
	EndDate    *string  `json:"endDate"`
	Pids       []string `json:"pids,omitempty"`
	StartDate  *string  `json:"startDate"`
	Type       string   `json:"type"`
}

type FetchStatus string

const (
	Ok      FetchStatus = "ok"
	Partial FetchStatus = "partial"
)

type Source string

const (
	Explicit   Source = "explicit"
	Followed   Source = "followed"
	LegacyV1   Source = "legacy-v1"
	Referenced Source = "referenced"
)

type Cid struct {
	Integer *int64
	String  *string
}

func (x *Cid) UnmarshalJSON(data []byte) error {
	object, err := unmarshalUnion(data, &x.Integer, nil, nil, &x.String, false, nil, false, nil, false, nil, false, nil, false)
	if err != nil {
		return err
	}
	if object {
	}
	return nil
}

func (x *Cid) MarshalJSON() ([]byte, error) {
	return marshalUnion(x.Integer, nil, nil, x.String, false, nil, false, nil, false, nil, false, nil, false)
}

func unmarshalUnion(data []byte, pi **int64, pf **float64, pb **bool, ps **string, haveArray bool, pa interface{}, haveObject bool, pc interface{}, haveMap bool, pm interface{}, haveEnum bool, pe interface{}, nullable bool) (bool, error) {
	if pi != nil {
		*pi = nil
	}
	if pf != nil {
		*pf = nil
	}
	if pb != nil {
		*pb = nil
	}
	if ps != nil {
		*ps = nil
	}

	dec := json.NewDecoder(bytes.NewReader(data))
	dec.UseNumber()
	tok, err := dec.Token()
	if err != nil {
		return false, err
	}

	switch v := tok.(type) {
	case json.Number:
		if pi != nil {
			i, err := v.Int64()
			if err == nil {
				*pi = &i
				return false, nil
			}
		}
		if pf != nil {
			f, err := v.Float64()
			if err == nil {
				*pf = &f
				return false, nil
			}
			return false, errors.New("Unparsable number")
		}
		return false, errors.New("Union does not contain number")
	case float64:
		return false, errors.New("Decoder should not return float64")
	case bool:
		if pb != nil {
			*pb = &v
			return false, nil
		}
		return false, errors.New("Union does not contain bool")
	case string:
		if haveEnum {
			return false, json.Unmarshal(data, pe)
		}
		if ps != nil {
			*ps = &v
			return false, nil
		}
		return false, errors.New("Union does not contain string")
	case nil:
		if nullable {
			return false, nil
		}
		return false, errors.New("Union does not contain null")
	case json.Delim:
		if v == '{' {
			if haveObject {
				return true, json.Unmarshal(data, pc)
			}
			if haveMap {
				return false, json.Unmarshal(data, pm)
			}
			return false, errors.New("Union does not contain object")
		}
		if v == '[' {
			if haveArray {
				return false, json.Unmarshal(data, pa)
			}
			return false, errors.New("Union does not contain array")
		}
		return false, errors.New("Cannot handle delimiter")
	}
	return false, errors.New("Cannot unmarshal union")
}

func marshalUnion(pi *int64, pf *float64, pb *bool, ps *string, haveArray bool, pa interface{}, haveObject bool, pc interface{}, haveMap bool, pm interface{}, haveEnum bool, pe interface{}, nullable bool) ([]byte, error) {
	if pi != nil {
		return json.Marshal(*pi)
	}
	if pf != nil {
		return json.Marshal(*pf)
	}
	if pb != nil {
		return json.Marshal(*pb)
	}
	if ps != nil {
		return json.Marshal(*ps)
	}
	if haveArray {
		return json.Marshal(pa)
	}
	if haveObject {
		return json.Marshal(pc)
	}
	if haveMap {
		return json.Marshal(pm)
	}
	if haveEnum {
		return json.Marshal(pe)
	}
	if nullable {
		return json.Marshal(nil)
	}
	return nil, errors.New("Union must not be null")
}
