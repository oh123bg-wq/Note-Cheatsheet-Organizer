import { Paper, Typography, Chip, Box, IconButton } from '@mui/material';
import PushPinIcon from '@mui/icons-material/PushPin';
import PushPinOutlinedIcon from '@mui/icons-material/PushPinOutlined';
import { useNavigate } from 'react-router';

export default function NoteCard({ note, onTogglePin }) {
  const navigate = useNavigate();

  // 处理点击 Pin 图标事件，阻止卡片自身的点击跳转
  const handlePinClick = (e) => {
    // prevent when click the pin button at the same time go to notedetailpage
    e.stopPropagation();
    if (onTogglePin) {
      onTogglePin(note.id);
    }
  };

  return (
    <Paper
      elevation={2}
      onClick={() => navigate(`/note/${note.id}`)}
      sx={{
        p: 2.5,
        borderRadius: 2,
        cursor: 'pointer',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        border: note.isPinned ? '2px solid #3b82f6' : '1px solid #e5e7eb',
        '&:hover': { boxShadow: 4 },
        position: 'relative',
      }}
    >
      {/* Pin button */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#111827' }}>
          {note.title}
        </Typography>

        <IconButton
          size="small"
          onClick={handlePinClick}
          sx={{ color: note.isPinned ? '#3b82f6' : '#9ca3af' }}
        >
          {note.isPinned ? (
            <PushPinIcon fontSize="small" sx={{ transform: 'rotate(-30deg)' }} />
          ) : (
            <PushPinOutlinedIcon fontSize="small" sx={{ transform: 'rotate(-30deg)' }} />
          )}
        </IconButton>
      </Box>

      <Box>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 'auto', fontWeight: 'bold'}}>
        {note.subject}
      </Typography>
      </Box>

      {/* Tag */}
      <Box>
        {note.tag && (
          <Chip
            label={note.tag}
            size="small"
            variant="outlined"
            sx={{ color: '#3b82f6', borderColor: '#3b82f6', borderRadius: 4 }}
          />
        )}
      </Box>

      {/* Content */}
      <Typography variant="body2" color="text.secondary" sx={{
        mt: 'auto',
        display: '-webkit-box',
        WebkitBoxOrient: 'vertical',
        WebkitLineClamp: 3, // 限制正文最多只显示 3 行
        overflow: 'hidden',
        wordBreak: 'break-word', // 强制没有空格的超长连续字符换行
      }}>
        {note.content}
      </Typography>

      {/* Last Edited */}
      <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
        Updated: {note.updatedAt ? new Date(note.updatedAt).toLocaleDateString() : 'N/A'}
      </Typography>
    </Paper>
  );
}