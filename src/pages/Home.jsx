import React, { useState } from "react";
import { Paper, TextField, MenuItem, Box } from "@mui/material";
import NoteCard from "../components/NoteCard";

// 解构接收父组件传来的 notes 属性，设置默认空数组防止报错
export default function Home({ notes = [], subjects=[] , onTogglePin }) {
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("");
  const [tag, setTag] = useState("");
  const [sortBy, setSortBy] = useState("Title");

  // 从所有笔记中提取出所有 tag，并去重fu
  const availableTags = [...new Set(notes.map((note) => note.tag))];

  // 使用动态的 notes 列表进行过滤筛选
  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
    // the first tolowercase is turn all data to small letter and second tolowercase is turn all user type data to small
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase());
      // Check if note matches selected subject (or return true if no subject selected)
    const matchesSubject = subject ? note.subject === subject : true;
    const matchesTag = tag ? note.tag === tag : true;

    return matchesSearch && matchesSubject && matchesTag;
  });

  // 让 isPinned 为 true 的置顶笔记排在最前面
  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (a.isPinned !== b.isPinned) {
      return a.isPinned ? -1 : 1; // 优先将 isPinned: true 排在前面
    }
    // 如果 Pin 状态相同，按照标题字母排序
    if (sortBy === "Title") {
      return a.title.localeCompare(b.title);
    }
    // 按最后编辑时间倒序排序（最新的排前面）
    if (sortBy === "Last Edited") {
      const timeA = a.updatedAt || Number(a.id) || 0; // 如果没有 updatedAt，使用 id(Date.now()) 作为兜底
      const timeB = b.updatedAt || Number(b.id) || 0;
      return timeB - timeA; // 新的在前
    }

    return 0;
  });

  return (
    <Box sx={{ backgroundColor: "#e0f2fe", minHeight: "calc(100vh - 64px)", py: 4 }}>
      <div className="container">
        {/* 顶部筛选栏 */}
        <Paper elevation={1} sx={{ p: 2, borderRadius: 2, mb: 4, display: "flex", gap: 2, flexWrap: "wrap" }}>
          <TextField
            sx={{ flex: 1, minWidth: 250 }}
            size="small"
            placeholder="Search titles or content..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <TextField
            select
            size="small"
            label="Subject" 
            sx={{ minWidth: 140 }}
            value={subject} //Shows whatever is currently stored in the 'subject' state
            onChange={(e) => setSubject(e.target.value)} //监听点击选择并更新 State
          >
            <MenuItem value="">All Subjects</MenuItem>
            {subjects.map((subj) => (
              <MenuItem key={subj} value={subj}>
                {subj}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            size="small"
            label="Tag"
            sx={{ minWidth: 120 }}
            value={tag}
            onChange={(e) => setTag(e.target.value)}
          >
            <MenuItem value="">All Tags</MenuItem>
            {availableTags.map((t) => (
            <MenuItem key={t} value={t}>
              {t}
            </MenuItem>
          ))}
          </TextField>

          <TextField
            select
            size="small"
            label="Sort By"
            sx={{ minWidth: 150 }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <MenuItem value="Last Edited">Last Edited</MenuItem>
            <MenuItem value="Title">Title</MenuItem>
          </TextField>
        </Paper>

        {/* 卡片渲染列表 */}
        <div className="row g-3">
          {sortedNotes.map((note) => (
            <div key={note.id} className="col-12 col-md-4 col-lg-3">
              {/* 把 onTogglePin 传给每一个 NoteCard */}
              <NoteCard note={note} onTogglePin={onTogglePin} />
            </div>
          ))}
        </div>
      </div>
    </Box>
  );
}