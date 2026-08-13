import React, { useState } from "react";
import { Paper, Typography, TextField, MenuItem, Button, Box } from "@mui/material";
import { useNavigate } from "react-router";

export default function AddNote({ subjects = [], onAddNote }) {
    const navigate = useNavigate();

    // Form States
    const [formData, setFormData] = useState({
        title: "",
        subject: "",
        tags: "",
        content: "",
    });

    // 处理输入框变更
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // 提交表单
    const handleSubmit = (e) => {
      // prevent refresh
        e.preventDefault();

        // 检查父组件是否有把函数传进来（防止因为没传而报错）
        if (onAddNote) {
            // 调用父组件 App.jsx 里的 handleAddNote 函数，并把用户填写的 formData 传过去
            onAddNote(formData);
        }

        // 提交后跳转回首页
        navigate("/");
    };

    return (
        <Box sx={{ backgroundColor: "#e0f2fe", minHeight: "calc(100vh - 64px)", py: 6 }}>
            <div className="container" style={{ maxWidth: "650px" }}>
                <Paper elevation={1} sx={{ p: 4, borderRadius: 2 }}>
                    {/* 页面标题 */}
                    <Typography variant="h5" sx={{ fontWeight: "bold", mb: 3 }}>
                        Create New Note
                    </Typography>

                    <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        {/* Title */}
                        <TextField label="Title" name="title" fullWidth size="small" value={formData.title} onChange={handleChange} required />

                        {/* Subject dropdown */}
                        <TextField select label="Subject" name="subject" fullWidth size="small" value={formData.subject} onChange={handleChange} required>
                            {subjects.map((subj) => (
                                <MenuItem key={subj} value={subj}>
                                    {subj}
                                </MenuItem>
                            ))}
                        </TextField>

                        {/* Tags dropdown */}
                        <TextField label="Tags" name="tags" fullWidth size="small" placeholder="exp: Hooks, State" value={formData.tags} onChange={handleChange} required/>

                        {/* Body Content */}
                        <TextField label="Body Content" name="content" fullWidth multiline rows={8} value={formData.content} onChange={handleChange} required/>

                        {/* Button */}
                        <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
                            <Button variant="outlined" onClick={() => navigate("/")} sx={{ color: "#374151", borderColor: "#d1d5db", px: 3, textTransform: "none" }}>
                                CANCEL
                            </Button>
                            <Button
                                type="submit"
                                variant="contained"
                                sx={{
                                    backgroundColor: "#3b82f6",
                                    "&:hover": { backgroundColor: "#2563eb" },
                                    px: 3,
                                    textTransform: "none",
                                }}
                            >
                                SAVE NOTE
                            </Button>
                        </Box>
                    </Box>
                </Paper>
            </div>
        </Box>
    );
}
