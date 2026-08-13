import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import NoteDetail from "./pages/NoteDetailPage";
import AddNote from "./pages/AddNote";
import SubjectsPage from "./pages/SubjectsPage";
import EditNote from "./pages/NoteEditorPage";

const DEFAULT_SUBJECTS = ["React", "Algorithms", "CSS"];

function App() {
    // 在父组件 App 中定义笔记数据状态 (run once only)
    // The useState hook is used to add state to functional components.
    // the current state (notes), and a function to update the state (setNotes)
    const [notes, setNotes] = useState(() => {
        const savedNotes = localStorage.getItem("my_notes_data");
        if (savedNotes) {
            try {
                return JSON.parse(savedNotes); // turns that text back into an array so React can use it.
            } catch {
                console.error("Failed to parse notes from localStorage");
            }
        }
        return []; //return empty array
    });

    const [subjects, setSubjects] = useState(() => {
        const savedSubjects = localStorage.getItem("my_subjects_data");
        if (savedSubjects) {
            try {
                return JSON.parse(savedSubjects); // turns that (string)text back into an array so React can use it.
            } catch {
                console.error;
            }
        }
        return DEFAULT_SUBJECTS;
    });

    // 监听 notes 变化：只要 notes 增加、删除或修改，自动存入 localStorage
    useEffect(() => {
        localStorage.setItem("my_notes_data", JSON.stringify(notes)); // 将 JS 数组转为 JSON 字符串保存 
    }, [notes]);

    useEffect(() => {
      // turns your array into text so you can save it but it keeps the array brackets [] and quotes "" inside the string
        localStorage.setItem("my_subjects_data", JSON.stringify(subjects)); 
    }, [subjects]);

    // 添加 Subject 方法
    const handleAddSubject = (newSubjectName) => {
      // trim is to strip away all leading and trailing whitespace
        const trimmed = newSubjectName.trim();
        // Validation: Ensure the string is NOT empty AND does NOT already exist in the subjects list
        if (trimmed && !subjects.includes(trimmed)) {
          // Update state by spreading previous subjects and appending the new trimmed subject
            setSubjects((prev) => [...prev, trimmed]);
        }
    };

    // 删除 Subject 方法
    const handleDeleteSubject = (subjectToDelete) => {
        // 检查是否有任何笔记正在使用这个 subject
        const isSubjectInUse = notes.some((note) => note.subject === subjectToDelete);

        // 如果有笔记正在使用，阻止删除并弹窗警告
        if (isSubjectInUse) {
            alert(`Cannot delete subject "${subjectToDelete}"! ` + `There are notes assigned to this subject. Please delete those notes or change their subject first.`);
            return; // 拦截执行，阻止删除
        }

        // 如果没有笔记使用，安全执行删除
        setSubjects((prev) => prev.filter((s) => s !== subjectToDelete));
    };

    // 添加笔记
    const handleAddNote = (newNoteData) => {
        const newNote = {
            id: String(Date.now()), // 自动生成唯一 ID
            ...newNoteData,
            tag: newNoteData.tags, // 将输入的 tags 映射给 tag 字段
            isPinned: false,
            updatedAt: Date.now(), // 记录创建/修改时间戳
        };
        // 将新笔记排在列表最前面
        setNotes((prevNotes) => [newNote, ...prevNotes]);
    };

    // 删除笔记
    const handleDeleteNote = (idToDelete) => {
        // 过滤掉匹配 ID 的笔记，保留其他笔记
        setNotes((prevNotes) => prevNotes.filter((note) => note.id !== idToDelete));
    };

    // 切换置顶状态
    // "This function toggles the pinned status (isPinned) of a specific note by its id.
    // It uses .map() to iterate through the notes array:
    // If a note's ID matches the clicked id, it creates a copy of that note and flips its isPinned boolean value using !note.isPinned.
    // For all other notes, it returns them untouched."
    const handleTogglePin = (id) => {
        setNotes((prevNotes) => prevNotes.map((note) => (note.id === id ? { ...note, isPinned: !note.isPinned } : note)));
    };

    // 更新/编辑笔记
    const handleUpdateNote = (updatedNote) => {
        setNotes((prevNotes) => prevNotes.map((note) => (note.id === updatedNote.id ? { ...updatedNote, updatedAt: Date.now() } : note)));
    };

    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                {/* 通过 Props 将 notes 传给 Home */}
                {/* 在 App.jsx 的 Routes 规则中： */}
                <Route path="/" element={<Home notes={notes} subjects={subjects} onTogglePin={handleTogglePin} />} />
                <Route path="/note/:id" element={<NoteDetail notes={notes} onDeleteNote={handleDeleteNote} />} />
                {/* 通过 Props 将 handleAddNote 函数传给 AddNote (命名为 onAddNote) */}
                <Route path="/add-note" element={<AddNote subjects={subjects} onAddNote={handleAddNote} />} />
                <Route path="/edit/:id" element={<EditNote notes={notes} subjects={subjects} onUpdateNote={handleUpdateNote} />} />
                <Route path="/subjects" element={<SubjectsPage subjects={subjects} onAddSubject={handleAddSubject} onDeleteSubject={handleDeleteSubject} />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
