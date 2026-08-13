import { Paper, Typography, Button, Chip, Box, Divider } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate, useParams } from "react-router";

// 接收从 App.jsx 传来的 notes 数组
export default function NoteDetailPage({ notes = [], onDeleteNote }) {
    const navigate = useNavigate();

    // 从 URL 路径获取当前笔记的 id (例如 /note/1 里的 "1") To know that user press which note
    const { id } = useParams();

    // 根据 id 从 notes 数组中查找对应的笔记对象
    const note = notes.find((n) => n.id === id);

    // 如果找不到该笔记（比如输入的 id 不存在），显示提示页面
    if (!note) {
        return (
            <Box sx={{ p: 4, textAlign: "center" }}>
                <Typography variant="h6" color="error" sx={{ mb: 2 }}>
                    Note not found!
                </Typography>
                <Button variant="contained" onClick={() => navigate("/")}>
                    Back to Home
                </Button>
            </Box>
        );
    }

    // 处理删除逻辑
    const handleDelete = () => {
        // 弹出防误触确认框
        const isConfirmed = window.confirm("Are you sure you want to delete this note?");
        if (isConfirmed) {
            if (onDeleteNote) {
                onDeleteNote(note.id); // 执行父组件传来的删除逻辑
            }
            navigate("/"); // 删除后跳转回首页
        }
    };

    // Word Count
    // first check the note.content got or not after that trim it and split it and count the word
    const wordCount = note.content ? note.content.trim().split(/\s+/).length : 0;

    return (
        <Box sx={{ backgroundColor: "#e0f2fe", minHeight: "calc(100vh - 64px)", py: 6 }}>
            <div className="container" style={{ maxWidth: "800px" }}>
                <Paper elevation={1} sx={{ p: 4, borderRadius: 2 }}>
                    {/* Back button */}
                    <Button startIcon={<ArrowBackIcon />} onClick={() => navigate("/")} sx={{ color: "#3b82f6", mb: 2, textTransform: "none" }}>
                        BACK
                    </Button>

                    {/* Edit and delete button */}
                    <Box sx={{ display: "flex", gap: 1.5, mb: 3 }}>
                        <Button variant="outlined" startIcon={<EditIcon />} onClick={() => navigate(`/edit/${note.id}`)} sx={{ color: "#3b82f6", borderColor: "#3b82f6", textTransform: "none" }}>
                            EDIT
                        </Button>
                        <Button variant="contained" startIcon={<DeleteIcon />} onClick={handleDelete} sx={{ backgroundColor: "#dc2626", "&:hover": { backgroundColor: "#b91c1c" }, textTransform: "none" }}>
                            DELETE
                        </Button>
                    </Box>

                    {/* Title */}
                    <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
                        {note.title}
                    </Typography>

                    {/* (Subject | Word Count) */}
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Subject: <strong>{note.subject}</strong> | Word Count: {wordCount}
                    </Typography>

                    {/* Tag */}
                    {note.tag && (
                        <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
                            <Chip label={`#${note.tag}`} size="small" sx={{ backgroundColor: "#e5e7eb", borderRadius: 1 }} />
                        </Box>
                    )}

                    <Divider sx={{ mb: 3 }} />

                    {/* Body content */}
                    <Typography
                        variant="body1"
                        sx={{
                            whitespace: "pre-line",
                            lineHeight: 1.8,
                            wordBreak: "break-word", // 强制没有空格的超长连续字符换行
                        }}
                    >
                        {note.content}
                    </Typography>
                </Paper>
            </div>
        </Box>
    );
}
