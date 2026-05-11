'use client';

import { Input, Select, Space } from "antd";
import Button from "../buttons/Buttons";
import DrawerNotes from "../drawer/DrawerNotes";
import { useState } from "react";
import { SearchOutlined } from '@ant-design/icons';

type HeaderProps = {
    getNotes: () => Promise<void> | void;
    availableTypes: string[];
    onSearchContent: (value: string) => void;
    onFilterTypesChange: (types: string[]) => void;
};

export default function Header({ getNotes, availableTypes, onSearchContent, onFilterTypesChange }: HeaderProps) {
    const [ drawerOpen, setDrawerOpen ] = useState(false);
    const [selectedItems, setSelectedItems] = useState<string[]>([]);

    const handleChangeTypes = (types: string[]) => {
        setSelectedItems(types);
        onFilterTypesChange(types);
    };

    const handleDrawerOpen = () => {
        setDrawerOpen(true);
    }
    const handleDrawerClose = () => {
        setDrawerOpen(false);
    }

    return (
        <header className="header">
            <h1 className="header-title mb-2">Note Univer</h1>
            <div className="header-actions">
                <Button onClick={handleDrawerOpen} type="primary">New Note</Button>
                <Space.Compact>
                    <Space.Addon>
                        <SearchOutlined />
                    </Space.Addon>
                    <Input placeholder="Search by content" onChange={(e) => onSearchContent(e.target.value)} />
                </Space.Compact>
                <Select
                    className="header-select"
                    mode="multiple"
                    placeholder="Filter by type"
                    value={selectedItems}
                    onChange={handleChangeTypes}
                    maxTagCount="responsive"
                    style={{ width: '100%' }}
                    options={availableTypes.map((item) => ({
                        value: item,
                        label: item,
                    }))}
                />
            </div>
            <DrawerNotes getNotes={getNotes} open={drawerOpen} onClose={handleDrawerClose} />

        </header>
    );
} 
