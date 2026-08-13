import { Paper, Typography, TextField, MenuItem, Button, Box } from '@mui/material';
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';

export default function EditNote({ notes = [], subjects = [], onUpdateNote }) {
  const navigate = useNavigate();

  const { id } = useParams(); // 从 URL 获取当前笔记的 id

  // 根据 id 找到要编辑的笔记
  const currentNote = notes.find((n) => n.id === id);

  // 定义动态表单状态
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    tag: '',
    content: '',
  });

  // 当找到当前笔记时，自动填充表单
  useEffect(() => {
    if (currentNote) {
      setFormData({
        title: currentNote.title || '',
        subject: currentNote.subject || '',
        tag: currentNote.tag || '',
        content: currentNote.content || '',
      });
    }
  }, [currentNote]);

  // 处理输入框变动
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 提交保存修改
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onUpdateNote && currentNote) {
      // 保留原来的 id 和 isPinned 状态，只更新编辑的内容
      onUpdateNote({
        ...currentNote,
        ...formData,
      });
    }
    navigate(`/note/${id}`); // 保存后跳转回该笔记的详情页
  };

  // 如果找不到笔记，显示错误提示
  if (!currentNote) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="error" sx={{ mb: 2 }}>
          Note not found!
        </Typography>
        <Button variant="contained" onClick={() => navigate('/')}>
          Back to Home
        </Button>
      </Box>
    );
  }
  
  return (
    <Box sx={{ backgroundColor: '#e0f2fe', minHeight: 'calc(100vh - 64px)', py: 6 }}>
      <div className="container" style={{ maxWidth: '650px' }}>
        <Paper elevation={1} sx={{ p: 4, borderRadius: 2 }}>
          {/* 页面标题 */}
          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
            Edit Note
          </Typography>

          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Title */}
            <TextField
              label="Title *"
              name="title"
              fullWidth
              size="small"
              value={formData.title}
              onChange={handleChange}
              required
            />

            {/* Subject */}
            <TextField
              select
              label="Subject"
              name="subject"
              fullWidth
              size="small"
              value={formData.subject}
              onChange={handleChange}
              required
            >
              {subjects.map((subj) => (
                <MenuItem key={subj} value={subj}>
                  {subj}
                </MenuItem>
              ))}
            </TextField>

            {/* Tags */}
            <TextField
              label="Tags"
              name="tag"
              fullWidth
              size="small"
              value={formData.tag}
              onChange={handleChange}
              required
            />

            {/* Body Content */}
            <TextField
              label="Body Content"
              name="content"
              fullWidth
              multiline
              rows={8}
              value={formData.content}
              onChange={handleChange}
              required
            />

            {/* Button */}
            <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
              <Button
                type="button" //
                variant="outlined"
                onClick={() => navigate(-1)}
                sx={{ color: '#374151', borderColor: '#d1d5db', px: 3, textTransform: 'none' }}
              >
                CANCEL
              </Button>
              <Button
                variant="contained"
                type='submit'
                sx={{
                  backgroundColor: '#3b82f6',
                  '&:hover': { backgroundColor: '#2563eb' },
                  px: 3,
                  textTransform: 'none',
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