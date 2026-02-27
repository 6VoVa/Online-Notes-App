import { Card, Tag } from "antd";
export default function NoteCard({ title, description, url, style }: { title: string, description: string, url: string, style?: React.CSSProperties }) {

    return (
        <Card title={(
            <div className="flex items-center gap-2">
                <span>{title}</span>
                <Tag color="blue">School</Tag>
                <Tag color="green">New</Tag>
            </div>
        )} variant="borderless" style={{ width: 300, ...style }}>
            <p>{description}</p>
            <a href={url} target="_blank" rel="noopener noreferrer">View Note</a>
            <br />
            
        </Card>
    )
}