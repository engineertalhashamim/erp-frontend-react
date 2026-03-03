import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  AppBar,
  Toolbar,
  Button,
  Divider,
  Typography,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField
} from '@mui/material';
import {
  FormatBold,
  FormatItalic,
  FormatUnderlined,
  FormatStrikethrough,
  FormatListBulleted,
  FormatListNumbered,
  FormatAlignLeft,
  FormatAlignCenter,
  FormatAlignRight,
  FormatAlignJustify,
  Link,
  InsertLink,
  Image,
  InsertPhoto,
  FormatQuote,
  FormatClear,
  Undo,
  Redo,
  ExpandMore
} from '@mui/icons-material';

// Agar FormatTextDirectionLToR available nahi hai toh alternative icons
import TextFieldsIcon from '@mui/icons-material/TextFields';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';

const RichText = () => {
  const [content, setContent] = useState('<p>Start typing your description here...</p>');
  const [selection, setSelection] = useState(null);
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);
  const [strike, setStrike] = useState(false);
  const [alignment, setAlignment] = useState('left');
  const [fontSize, setFontSize] = useState('12pt');
  const [textDirection, setTextDirection] = useState('ltr');
  const [linkDialogOpen, setLinkDialogOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [linkText, setLinkText] = useState('');
  const [fontMenuAnchor, setFontMenuAnchor] = useState(null);
  const [formatMenuAnchor, setFormatMenuAnchor] = useState(null);
  const [insertMenuAnchor, setInsertMenuAnchor] = useState(null);
  const editorRef = useRef(null);

  // Font sizes
  const fontSizes = [
    '8pt',
    '9pt',
    '10pt',
    '11pt',
    '12pt',
    '14pt',
    '16pt',
    '18pt',
    '20pt',
    '22pt',
    '24pt',
    '26pt',
    '28pt',
    '36pt',
    '48pt',
    '72pt'
  ];

  // Format options
  const formatOptions = [
    { label: 'Paragraph', tag: 'p' },
    { label: 'Heading 1', tag: 'h1' },
    { label: 'Heading 2', tag: 'h2' },
    { label: 'Heading 3', tag: 'h3' },
    { label: 'Heading 4', tag: 'h4' },
    { label: 'Heading 5', tag: 'h5' },
    { label: 'Heading 6', tag: 'h6' },
    { label: 'Preformatted', tag: 'pre' },
    { label: 'Address', tag: 'address' }
  ];

  // Initialize editor - Force LTR direction
  useEffect(() => {
    if (editorRef.current) {
      // Set initial content with LTR direction
      editorRef.current.innerHTML = '<p style="direction: ltr; text-align: left;">Start typing your description here...</p>';
      editorRef.current.style.direction = 'ltr';
      editorRef.current.style.textAlign = 'left';

      // Add input event listener to maintain LTR
      const handleInput = () => {
        // Force LTR on all new content
        const sel = window.getSelection();
        if (sel.rangeCount > 0) {
          const range = sel.getRangeAt(0);
          const parent = range.commonAncestorContainer.parentElement;
          parent.style.direction = 'ltr';
          parent.style.textAlign = 'left';
        }
        updateContent();
      };

      editorRef.current.addEventListener('input', handleInput);

      return () => {
        if (editorRef.current) {
          editorRef.current.removeEventListener('input', handleInput);
        }
      };
    }
  }, []);

  // Handle selection changes
  useEffect(() => {
    const handleSelectionChange = () => {
      if (editorRef.current) {
        const sel = window.getSelection();
        if (sel.rangeCount > 0 && editorRef.current.contains(sel.anchorNode)) {
          setSelection(sel.toString());

          // Check formatting
          const parent = sel.anchorNode.parentElement;
          setBold(parent.tagName === 'B' || parent.tagName === 'STRONG' || parent.style.fontWeight === 'bold');
          setItalic(parent.tagName === 'I' || parent.tagName === 'EM' || parent.style.fontStyle === 'italic');
          setUnderline(parent.style.textDecoration === 'underline');
          setStrike(parent.style.textDecoration === 'line-through');
        }
      }
    };

    document.addEventListener('selectionchange', handleSelectionChange);
    return () => document.removeEventListener('selectionchange', handleSelectionChange);
  }, []);

  // Format text functions
  const formatText = (command, value = null) => {
    if (editorRef.current) {
      editorRef.current.focus();

      // Save selection
      const selection = window.getSelection();
      const range = selection.getRangeAt(0);

      // Apply command
      document.execCommand(command, false, value);

      // Ensure LTR direction after formatting
      if (selection.rangeCount > 0) {
        const newRange = selection.getRangeAt(0);
        const parent = newRange.commonAncestorContainer.parentElement;
        parent.style.direction = 'ltr';
        parent.style.textAlign = 'left';
      }

      updateContent();
    }
  };

  const updateContent = () => {
    if (editorRef.current) {
      setContent(editorRef.current.innerHTML);
    }
  };

  // Handle text direction - Only allow LTR
  const handleTextDirection = (direction) => {
    if (editorRef.current) {
      editorRef.current.focus();

      // Always force LTR
      if (selection) {
        // Apply to selected text
        document.execCommand('styleWithCSS', false, true);
        document.execCommand('dir', false, 'ltr');
      } else {
        // Apply to entire editor
        editorRef.current.style.direction = 'ltr';
        editorRef.current.style.textAlign = 'left';
      }

      setTextDirection('ltr');
      updateContent();
    }
  };

  // Insert link
  const insertLink = () => {
    if (linkUrl) {
      formatText('createLink', linkUrl);
      setLinkDialogOpen(false);
      setLinkUrl('');
    }
  };

  // Insert image
  const insertImage = (url) => {
    formatText('insertImage', url);
  };

  // Clear formatting
  const clearFormatting = () => {
    formatText('removeFormat');
    // Reset direction to LTR
    if (editorRef.current) {
      editorRef.current.style.direction = 'ltr';
      editorRef.current.style.textAlign = 'left';
      setTextDirection('ltr');
    }
  };

  // Set font size
  const handleFontSizeChange = (size) => {
    formatText('fontSize', fontSizes.indexOf(size) + 1);
    setFontSize(size);
    setFontMenuAnchor(null);
  };

  // Set text alignment
  const handleAlignmentChange = (align) => {
    if (align !== null) {
      formatText('justify' + align.charAt(0).toUpperCase() + align.slice(1));
      setAlignment(align);
    }
  };

  // Insert list
  const insertList = (type) => {
    formatText(type === 'bullet' ? 'insertUnorderedList' : 'insertOrderedList');
  };

  // Handle paste to clean formatting and maintain LTR
  const handlePaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text/plain');

    // Insert plain text with LTR formatting
    const span = document.createElement('span');
    span.style.direction = 'ltr';
    span.style.textAlign = 'left';
    span.textContent = text;

    document.execCommand('insertHTML', false, span.outerHTML);
    updateContent();
  };

  // Handle keydown to prevent RTL
  const handleKeyDown = (e) => {
    // Allow normal typing
    if (e.key.length === 1) {
      // Insert character with LTR styling
      const sel = window.getSelection();
      if (sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);
        const textNode = document.createTextNode(e.key);
        range.insertNode(textNode);
        range.setStartAfter(textNode);
        range.setEndAfter(textNode);
        sel.removeAllRanges();
        sel.addRange(range);

        // Ensure parent has LTR
        const parent = textNode.parentElement;
        if (parent) {
          parent.style.direction = 'ltr';
          parent.style.textAlign = 'left';
        }

        e.preventDefault();
        updateContent();
      }
    }
  };

  return (
    <Box
      sx={{
        width: '100%',
        border: '1px solid #dcdcdc',
        borderRadius: '6px',
        overflow: 'hidden',
        backgroundColor: '#fff',
        direction: 'ltr'
      }}
    >
      {/* Toolbar */}
      <AppBar
        position="static"
        color="transparent"
        elevation={0}
        sx={{
          backgroundColor: '#f8f8f8',
          borderBottom: '1px solid #dcdcdc',
          minHeight: '36px',
          direction: 'ltr'
        }}
      >
        <Toolbar variant="dense" sx={{ minHeight: '36px', padding: '0 12px', direction: 'ltr' }}>
          {/* File Menu */}
          <Button
            size="small"
            sx={{
              textTransform: 'none',
              fontSize: '13px',
              color: '#333',
              minWidth: 'auto',
              padding: '4px 8px'
            }}
          >
            File
          </Button>

          <Divider orientation="vertical" flexItem sx={{ mx: 1, my: 1 }} />

          {/* Edit Menu */}
          <Button
            size="small"
            sx={{
              textTransform: 'none',
              fontSize: '13px',
              color: '#333',
              minWidth: 'auto',
              padding: '4px 8px'
            }}
          >
            Edit
          </Button>

          <Divider orientation="vertical" flexItem sx={{ mx: 1, my: 1 }} />

          {/* View Menu */}
          <Button
            size="small"
            sx={{
              textTransform: 'none',
              fontSize: '13px',
              color: '#333',
              minWidth: 'auto',
              padding: '4px 8px'
            }}
          >
            View
          </Button>

          <Divider orientation="vertical" flexItem sx={{ mx: 1, my: 1 }} />

          {/* Insert Menu */}
          <Button
            size="small"
            onClick={(e) => setInsertMenuAnchor(e.currentTarget)}
            sx={{
              textTransform: 'none',
              fontSize: '13px',
              color: '#333',
              minWidth: 'auto',
              padding: '4px 8px'
            }}
          >
            Insert
          </Button>
          <Menu anchorEl={insertMenuAnchor} open={Boolean(insertMenuAnchor)} onClose={() => setInsertMenuAnchor(null)}>
            <MenuItem
              onClick={() => {
                setLinkDialogOpen(true);
                setInsertMenuAnchor(null);
              }}
            >
              <InsertLink sx={{ mr: 1, fontSize: 18 }} />
              Link
            </MenuItem>
            <MenuItem
              onClick={() => {
                insertImage('https://via.placeholder.com/150');
                setInsertMenuAnchor(null);
              }}
            >
              <Image sx={{ mr: 1, fontSize: 18 }} />
              Image
            </MenuItem>
            <MenuItem
              onClick={() => {
                formatText('insertHorizontalRule');
                setInsertMenuAnchor(null);
              }}
            >
              Horizontal Line
            </MenuItem>
          </Menu>

          <Divider orientation="vertical" flexItem sx={{ mx: 1, my: 1 }} />

          {/* Format Menu */}
          <Button
            size="small"
            onClick={(e) => setFormatMenuAnchor(e.currentTarget)}
            sx={{
              textTransform: 'none',
              fontSize: '13px',
              color: '#333',
              minWidth: 'auto',
              padding: '4px 8px'
            }}
          >
            Format
          </Button>
          <Menu anchorEl={formatMenuAnchor} open={Boolean(formatMenuAnchor)} onClose={() => setFormatMenuAnchor(null)}>
            {formatOptions.map((option) => (
              <MenuItem
                key={option.tag}
                onClick={() => {
                  formatText('formatBlock', `<${option.tag}>`);
                  setFormatMenuAnchor(null);
                }}
              >
                {option.label}
              </MenuItem>
            ))}
            <Divider />
            <MenuItem onClick={clearFormatting}>
              <FormatClear sx={{ mr: 1, fontSize: 18 }} />
              Clear Formatting
            </MenuItem>
          </Menu>

          <Divider orientation="vertical" flexItem sx={{ mx: 1, my: 1 }} />

          {/* Tools Menu */}
          <Button
            size="small"
            sx={{
              textTransform: 'none',
              fontSize: '13px',
              color: '#333',
              minWidth: 'auto',
              padding: '4px 8px'
            }}
          >
            Tools
          </Button>

          <Divider orientation="vertical" flexItem sx={{ mx: 1, my: 1 }} />

          {/* Table Menu */}
          <Button
            size="small"
            sx={{
              textTransform: 'none',
              fontSize: '13px',
              color: '#333',
              minWidth: 'auto',
              padding: '4px 8px'
            }}
          >
            Table
          </Button>

          {/* Spacer */}
          <Box sx={{ flexGrow: 1 }} />

          {/* Font Info */}
          <Typography variant="body2" sx={{ fontSize: '13px', color: '#666', mr: 1 }}>
            System Font
          </Typography>

          <Divider orientation="vertical" flexItem sx={{ mx: 1, my: 1 }} />

          {/* Font Size */}
          <Button
            size="small"
            onClick={(e) => setFontMenuAnchor(e.currentTarget)}
            endIcon={<ExpandMore fontSize="small" />}
            sx={{
              textTransform: 'none',
              fontSize: '13px',
              color: '#333',
              minWidth: 'auto',
              padding: '4px 8px'
            }}
          >
            {fontSize}
          </Button>
          <Menu anchorEl={fontMenuAnchor} open={Boolean(fontMenuAnchor)} onClose={() => setFontMenuAnchor(null)}>
            {fontSizes.map((size) => (
              <MenuItem key={size} onClick={() => handleFontSizeChange(size)}>
                {size}
              </MenuItem>
            ))}
          </Menu>
        </Toolbar>

        {/* Second Row - Formatting Toolbar */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            px: 2,
            py: 1,
            backgroundColor: '#f0f0f0',
            borderTop: '1px solid #dcdcdc',
            gap: 1,
            direction: 'ltr'
          }}
        >
          {/* Undo/Redo */}
          <IconButton size="small" onClick={() => formatText('undo')}>
            <Undo fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => formatText('redo')}>
            <Redo fontSize="small" />
          </IconButton>

          <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

          {/* Text Formatting */}
          <ToggleButtonGroup size="small">
            <ToggleButton value="bold" selected={bold} onClick={() => formatText('bold')}>
              <FormatBold fontSize="small" />
            </ToggleButton>
            <ToggleButton value="italic" selected={italic} onClick={() => formatText('italic')}>
              <FormatItalic fontSize="small" />
            </ToggleButton>
            <ToggleButton value="underline" selected={underline} onClick={() => formatText('underline')}>
              <FormatUnderlined fontSize="small" />
            </ToggleButton>
            <ToggleButton value="strikethrough" selected={strike} onClick={() => formatText('strikeThrough')}>
              <FormatStrikethrough fontSize="small" />
            </ToggleButton>
          </ToggleButtonGroup>

          <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

          {/* Lists */}
          <IconButton size="small" onClick={() => insertList('bullet')}>
            <FormatListBulleted fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => insertList('number')}>
            <FormatListNumbered fontSize="small" />
          </IconButton>

          <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

          {/* Alignment */}
          <ToggleButtonGroup size="small" value={alignment} exclusive onChange={(e, newAlign) => handleAlignmentChange(newAlign)}>
            <ToggleButton value="left">
              <FormatAlignLeft fontSize="small" />
            </ToggleButton>
            <ToggleButton value="center">
              <FormatAlignCenter fontSize="small" />
            </ToggleButton>
            <ToggleButton value="right">
              <FormatAlignRight fontSize="small" />
            </ToggleButton>
            <ToggleButton value="justify">
              <FormatAlignJustify fontSize="small" />
            </ToggleButton>
          </ToggleButtonGroup>

          <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

          {/* Link */}
          <IconButton size="small" onClick={() => setLinkDialogOpen(true)}>
            <Link fontSize="small" />
          </IconButton>

          {/* Image */}
          <IconButton size="small" onClick={() => insertImage('https://via.placeholder.com/150')}>
            <Image fontSize="small" />
          </IconButton>
        </Box>
      </AppBar>

      {/* Editable Content Area - Fixed LTR Direction */}
      <Box
        ref={editorRef}
        contentEditable
        onPaste={handlePaste}
        onKeyDown={handleKeyDown}
        onInput={updateContent}
        onBlur={updateContent}
        sx={{
          minHeight: '150px',
          maxHeight: '500px',
          overflowY: 'auto',
          padding: '16px',
          fontSize: '12pt',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          lineHeight: 1.6,
          outline: 'none',
          direction: 'ltr',
          textAlign: 'left',
          '&:focus': {
            outline: 'none',
            border: 'none'
          },
          '& *': {
            direction: 'ltr !important',
            textAlign: 'left !important',
            unicodeBidi: 'embed !important'
          },
          '& ul, & ol': {
            paddingLeft: '24px',
            margin: '8px 0'
          },
          '& h1, & h2, & h3, & h4, & h5, & h6': {
            margin: '16px 0 8px 0'
          },
          '& p': {
            margin: '8px 0'
          },
          '& img': {
            maxWidth: '100%',
            height: 'auto'
          }
        }}
      />

      {/* Link Insert Dialog */}
      <Dialog open={linkDialogOpen} onClose={() => setLinkDialogOpen(false)}>
        <DialogTitle>Insert Link</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="URL"
            fullWidth
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://example.com"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setLinkDialogOpen(false)}>Cancel</Button>
          <Button onClick={insertLink} variant="contained">
            Insert
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default RichText;
