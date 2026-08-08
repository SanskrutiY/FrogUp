import React, { useState, useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, Paper, Typography, Box, Stack, Tooltip, IconButton, Button } from '@mui/material';
import { formatDate } from "../utils/dateUtils";
import { colors } from "../theme/palette";
import SearchBar from './SearchBar';
import SettingsBackupRestoreIcon from '@mui/icons-material/SettingsBackupRestore';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import * as repository from '../repository/index';

export default function Bin ({ notes, open, onClose }) {
    
    const [filteredNotes, setFilteredNotes] = useState([]);
    const [data, setData] = useState({});
    const [error, setError] = useState("");

    useEffect(() => {
        setFilteredNotes(notes);
    }, [notes]);

    const handleRestore = (note) => {
        if (window.confirm("Are you sure you want to restore this note?")) {
            repository.restoreNoteById(note.noteId, setData, setError);
        }
        window.location.reload();
    };
    const handleDeletePermanently = (note) => {
        if (window.confirm("This note will be deleted permanently. Once deleted, cannot be restored. Delete this note?")) {
            repository.deleteNotePermanently(note.noteId, setData, setError);
        }
        window.location.reload();
    };
    
    const handleRestoreAll = () => {
        if (window.confirm("Restore all notes?")) {
            filteredNotes.forEach((note) => {
                repository.restoreNoteById(note.noteId, setData, setError);
            });
        }
        window.location.reload();
    };
    const handleDeleteAll = () => {
        if (window.confirm("Permanently delete all notes? Once deleted, cannot be restored.")) {
            filteredNotes.forEach((note) => {
                repository.deleteNotePermanently(note.noteId, setData, setError);
            });
        }
        window.location.reload();
    };

    return(
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle>Bin 🗑️</DialogTitle>

        <DialogContent
            sx={{
                height: 500,
                display: "flex",
                flexDirection: "column",
                gap: 2,
                overflow: "hidden",
            }}
        >
            {/* Reuse SearchBar */}
            <SearchBar
                allNotes={notes}
                setFilteredNotes={setFilteredNotes}
            />

            <Box
                sx={{
                    flex: 1,
                    minHeight: 0,
                    overflowY: "auto",
                    pr: 1,
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        mb: 1,
                        gap: 2,
                    }}
                >
                    <Button 
                        color="primary" 
                        variant="outlined"
                        disabled={filteredNotes.length === 0}
                        sx={{ "&:hover": {color: "#d32f2f"} }}
                        onClick={handleDeleteAll}
                    >
                        Delete All
                    </Button>
                    <Button 
                        color="primary" 
                        variant="contained"
                        disabled={filteredNotes.length === 0}
                        onClick={handleRestoreAll}
                    >
                        Restore All
                    </Button>
                </Box>
                <Stack spacing={1.5}>
                    {filteredNotes.length > 0 ? (
                        filteredNotes.map((note) => (
                            <Paper
                                key={note.noteId}
                                elevation={0}
                                sx={{
                                    p: 2,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    border: "2px solid",
                                    borderColor: colors.darkPaper,
                                    borderRadius: 2,
                                    bgcolor: colors.darkPaper,
                                    boxShadow: 4,
                                }}
                            >
                                <Box>
                                    <Typography fontWeight={600}>
                                        {note.noteTitle}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{
                                            display: "-webkit-box",
                                            WebkitBoxOrient: "vertical",
                                            WebkitLineClamp: 1,
                                            overflow: "hidden",
                                        }}
                                    >
                                        {note.noteContent}
                                    </Typography>

                                    <Typography variant="caption" color="text.secondary">
                                        {formatDate(note.createdOn)}
                                    </Typography>
                                </Box>

                                {/* restore / permanently delete buttons later */}
                                <Box
                                    sx={{
                                        display: "flex",
                                    }}
                                >
                                    <Tooltip title="Delete Permanently">
                                        <IconButton size="small" onClick={() => handleDeletePermanently(note)} sx={{ "&:hover": {color: "red"} }}>
                                            <DeleteOutlinedIcon />   
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Restore">
                                        <IconButton size="small" onClick={() => handleRestore(note)} sx={{ "&:hover": {color: colors.brown} }}>
                                            <SettingsBackupRestoreIcon />   
                                        </IconButton>
                                    </Tooltip>
                                </Box>
                            </Paper>
                        ))
                    ) : (
                        <Typography color="text.secondary">
                            Your bin is empty 🐸
                        </Typography>
                    )}
                </Stack>
            </Box>
        </DialogContent>
        </Dialog>
    );
};