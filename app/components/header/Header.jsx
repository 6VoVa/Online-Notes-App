'use client';

import { Space } from "antd";
import Button from "../buttons/Buttons";
import DrawerNotes from "../drawer/DrawerNotes";
import { useState } from "react";

export default function Header() {
    const [ drawerOpen, setDrawerOpen ] = useState(false);

    const handleDrawerOpen = () => {
        setDrawerOpen(true);
    }
    const handleDrawerClose = () => {
        setDrawerOpen(false);
    }

    const handleOnClick = () => {
        console.log("New Note button clicked");
    }

    return (
        <header className="header">
            <h1 className="header-title mb-2">Note Univer</h1>
            <Space size="large">
                <Button onClick={handleDrawerOpen} type="primary">New Note</Button>
            </Space>

            <DrawerNotes open={drawerOpen} onClose={handleDrawerClose} />
        </header>
    );
} 