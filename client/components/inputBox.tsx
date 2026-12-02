"use client"

import React, { useState } from "react";

interface InputBoxProps {
    onSend: (message: string) => void;
    disabled?: boolean;
}

const InputBox = ({ onSend, disabled }: InputBoxProps) => {
    const [input, setInput] = useState("")
    const handleSend = () => {
        if (input.trim()) {
            onSend(input)
            setInput("")
        }
    }
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }
    return (
        <div className="border-t border-border bg-background p-4">
            <div className="flex gap-2">
                <input
                    type="text"
                    placeholder="Type your answer..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    disabled={disabled}
                    className="flex-1"
                />
                <button onClick={handleSend} disabled={disabled || !input.trim()}> Send </button>
            </div>
        </div>
    )

}

export default InputBox
