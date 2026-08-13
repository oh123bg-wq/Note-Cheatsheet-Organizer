import { Paper, Typography, TextField, Button, List, ListItem, ListItemText, IconButton, Box } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router';
import { useState } from 'react';

export default function SubjectsPage({ subjects = [], onAddSubject, onDeleteSubject }) {
  const navigate = useNavigate();

  const [newSubject, setNewSubject] = useState('');

  // 处理添加点击事件
  const handleAdd = () => {
    if (newSubject.trim()) {
      onAddSubject(newSubject);
      setNewSubject(''); // 清空输入框
    }
  };

  return (
    <Box sx={{ backgroundColor: '#e0f2fe', minHeight: 'calc(100vh - 64px)', py: 6 }}>
      <div className="container" style={{ maxWidth: '600px' }}>
        <Paper elevation={1} sx={{ p: 4, borderRadius: 2 }}>
          {/* Back button */}
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/')}
            sx={{ color: '#3b82f6', mb: 2, textTransform: 'none' }}
          >
            BACK
          </Button>

          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
            Manage Subjects
          </Typography>

          {/* Subject */}
          <div className="d-flex gap-2 mb-4">
            <TextField size="small" fullWidth placeholder="New Subject Name" value={newSubject} onChange={(e) => setNewSubject(e.target.value)}/>
            <Button variant="contained" onClick={handleAdd} sx={{ backgroundColor: '#3b82f6', textTransform: 'none' }}>
              ADD
            </Button>
          </div>

          {/* Subject */}
          <List>
            {subjects.map((subject, index) => (
              <ListItem
                key={index}
                sx={{ borderBottom: '1px solid #f3f4f6' }}
                secondaryAction={
                  <IconButton edge="end" color="error" onClick={() => onDeleteSubject(subject)}>
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <ListItemText primary={subject} />
              </ListItem>
            ))}
          </List>
        </Paper>
      </div>
    </Box>
  );
}