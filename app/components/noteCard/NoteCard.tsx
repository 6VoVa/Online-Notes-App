import { Button, Card, Popconfirm, Tag } from "antd";
import Link from "next/link";

const typeColorMap: Record<string, string> = {
    school: "blue",
    work: "gold",
    private: "magenta",
    personal: "purple",
    other: "default",
};

export default function NoteCard({ title, description, url, type, style, onEdit, onDelete }: { title: string, description: string, url: string, type?: string, style?: React.CSSProperties, onEdit?: () => void, onDelete?: () => void }) {
    const noteType = type || "school";
    const typeColor = typeColorMap[noteType] || "default";
    const noteLink = url ? `/notes/${encodeURIComponent(url)}` : "";

    return (
        <Card title={(
            <div className="flex flex-col gap-2 py-4">
                <span style={{width: "100%", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>{title}</span>
              
                <div className="align-self-start flex gap-2">
                    <Tag color={typeColor}>{noteType}</Tag>
                    <Tag color="green">New</Tag>
                </div>
            </div>
        )} variant="borderless" style={{ width: 300, ...style }}>
            <p>{description}</p>
            {noteLink ? <Link href={noteLink}>View Note</Link> : <span>No link</span>}
            <br />
            <div className="mt-4 flex gap-2">
                <Button size="small" type="primary" onClick={onEdit}>Edit</Button>
                <Popconfirm title="Delete this note?" onConfirm={onDelete} okText="Yes" cancelText="No">
                    <Button size="small" danger>Delete</Button>
                </Popconfirm>
            </div>

        </Card>
    )
}
