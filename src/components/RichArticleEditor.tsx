import React, { useEffect, useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Code2,
  Eye,
  Highlighter,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Palette,
  Quote,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Underline,
  Undo2,
} from 'lucide-react';
import {
  ensureEditorHtml,
  escapeHtml,
  plainTextToHtml,
  sanitizeRichHtml,
  sanitizeSafeUrl,
} from '../utils/richText';

interface RichArticleEditorProps {
  id?: string;
  value: string;
  onChange: (nextValue: string) => void;
  placeholder?: string;
}

const TEXT_COLORS = [
  { label: 'Putih (Standar)', value: '#f1f5f9' },
  { label: 'Biru Langit', value: '#38bdf8' },
  { label: 'Hijau Emerald', value: '#34d399' },
  { label: 'Kuning Emas', value: '#fbbf24' },
  { label: 'Oranye', value: '#fb923c' },
  { label: 'Merah Muda', value: '#f472b6' },
  { label: 'Merah', value: '#f87171' },
  { label: 'Abu Lembut', value: '#94a3b8' },
];

const HIGHLIGHT_COLORS = [
  { label: 'Hapus Stabilo', value: 'transparent' },
  { label: 'Kuning', value: 'rgba(250, 204, 21, 0.35)' },
  { label: 'Hijau', value: 'rgba(52, 211, 153, 0.3)' },
  { label: 'Biru', value: 'rgba(56, 189, 248, 0.3)' },
  { label: 'Pink', value: 'rgba(244, 114, 182, 0.3)' },
];

export const RichArticleEditor: React.FC<RichArticleEditorProps> = ({
  id = 'body',
  value,
  onChange,
  placeholder = 'Tulis isi lengkap artikel atau pilih draf di atas...',
}) => {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const lastEmittedRef = useRef<string>('');
  const savedRangeRef = useRef<Range | null>(null);

  const [mode, setMode] = useState<'visual' | 'source'>('visual');
  const [activePopover, setActivePopover] = useState<
    null | 'link' | 'image' | 'color' | 'highlight'
  >(null);
  const [linkUrl, setLinkUrl] = useState('');
  const [linkText, setLinkText] = useState('');
  const [imgUrl, setImgUrl] = useState('');
  const [imgAlt, setImgAlt] = useState('');
  const [inlineError, setInlineError] = useState('');

  // Sync external updates (e.g., loading Bank Draf, AI Generator, or switching articles) into visual editor
  useEffect(() => {
    if (mode !== 'visual') return;
    const el = editorRef.current;
    if (!el) return;
    if (value === lastEmittedRef.current) return;
    const html = sanitizeRichHtml(ensureEditorHtml(value));
    if (el.innerHTML !== html) {
      el.innerHTML = html;
      lastEmittedRef.current = value;
    }
  }, [value, mode]);

  const emitFromEditor = () => {
    const el = editorRef.current;
    if (!el) return;
    const html = el.innerHTML;
    lastEmittedRef.current = html;
    onChange(html);
  };

  const saveSelection = () => {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    if (editorRef.current?.contains(range.commonAncestorContainer)) {
      savedRangeRef.current = range.cloneRange();
    }
  };

  const restoreSelection = () => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    const sel = window.getSelection();
    if (!sel || !savedRangeRef.current) return;
    sel.removeAllRanges();
    sel.addRange(savedRangeRef.current);
  };

  const execCmd = (command: string, cmdValue?: string) => {
    if (mode !== 'visual') return;
    editorRef.current?.focus();
    document.execCommand(command, false, cmdValue);
    emitFromEditor();
  };

  const handleOpenLinkPopover = () => {
    saveSelection();
    setInlineError('');
    const sel = window.getSelection();
    setLinkText(sel ? sel.toString().trim() : '');
    setLinkUrl('');
    setActivePopover((prev) => (prev === 'link' ? null : 'link'));
  };

  const handleInsertLink = () => {
    const safeHref = sanitizeSafeUrl(linkUrl, true);
    if (!safeHref) {
      setInlineError('Masukkan link yang valid (mis. https://arisensei.web.id atau mailto:...).');
      return;
    }
    const label = (linkText || safeHref).trim();
    restoreSelection();
    const sel = window.getSelection();
    const anchorHtml = `<a href="${escapeHtml(safeHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
    if (sel && sel.rangeCount > 0 && !sel.isCollapsed && !linkText) {
      document.execCommand('createLink', false, safeHref);
    } else {
      document.execCommand('insertHTML', false, anchorHtml);
    }
    emitFromEditor();
    setActivePopover(null);
    setLinkUrl('');
    setLinkText('');
    setInlineError('');
  };

  const handleOpenImagePopover = () => {
    saveSelection();
    setInlineError('');
    setImgUrl('');
    setImgAlt('');
    setActivePopover((prev) => (prev === 'image' ? null : 'image'));
  };

  const handleInsertImage = () => {
    const safeSrc = sanitizeSafeUrl(imgUrl, false);
    if (!safeSrc) {
      setInlineError('Masukkan URL gambar yang valid (diawali https:// atau http://).');
      return;
    }
    const alt = escapeHtml(imgAlt.trim() || 'Ilustrasi artikel');
    restoreSelection();
    document.execCommand(
      'insertHTML',
      false,
      `<p><img src="${escapeHtml(safeSrc)}" alt="${alt}" /></p><p><br></p>`
    );
    emitFromEditor();
    setActivePopover(null);
    setImgUrl('');
    setImgAlt('');
    setInlineError('');
  };

  const toolBtnCls =
    'w-7 h-7 rounded-lg flex items-center justify-center text-slate-200 hover:bg-sky-500/20 hover:text-sky-200 transition cursor-pointer disabled:opacity-35';

  return (
    <div className="rounded-xl border border-sky-200/20 bg-[#06111c] overflow-hidden">
      {/* Toolbar Bergaya Blogger / WordPress */}
      <div className="flex flex-wrap items-center gap-1 px-2 py-2 border-b border-sky-200/15 bg-[#0a1d2e]">
        {/* Undo / Redo */}
        <button
          type="button"
          className={toolBtnCls}
          title="Urungkan (Undo)"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            execCmd('undo');
          }}
        >
          <Undo2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          className={toolBtnCls}
          title="Ulangi (Redo)"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            execCmd('redo');
          }}
        >
          <Redo2 className="w-3.5 h-3.5" />
        </button>

        <span className="w-px h-5 bg-white/10 mx-0.5" />

        {/* Format Blok (Normal / H2 / H3 / Kutipan) */}
        <select
          aria-label="Format Judul Paragraf"
          disabled={mode !== 'visual'}
          defaultValue="p"
          onChange={(e) => {
            const tag = e.target.value;
            execCmd('formatBlock', tag);
            e.target.value = 'p';
          }}
          className="h-7 px-2 rounded-lg bg-[#06111c] border border-sky-200/20 text-[11px] font-bold text-slate-200 cursor-pointer disabled:opacity-35"
        >
          <option value="p">Normal</option>
          <option value="h2">Judul H2</option>
          <option value="h3">Subjudul H3</option>
          <option value="blockquote">Kutipan</option>
        </select>

        <span className="w-px h-5 bg-white/10 mx-0.5" />

        {/* Bold, Italic, Underline, Strike */}
        <button
          type="button"
          className={toolBtnCls}
          title="Tebal (Bold)"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            execCmd('bold');
          }}
        >
          <Bold className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          className={toolBtnCls}
          title="Miring (Italic)"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            execCmd('italic');
          }}
        >
          <Italic className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          className={toolBtnCls}
          title="Garis Bawah (Underline)"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            execCmd('underline');
          }}
        >
          <Underline className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          className={toolBtnCls}
          title="Coret (Strikethrough)"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            execCmd('strikeThrough');
          }}
        >
          <Strikethrough className="w-3.5 h-3.5" />
        </button>

        {/* Warna Teks & Stabilo */}
        <button
          type="button"
          className={`${toolBtnCls} ${activePopover === 'color' ? 'bg-sky-500/30 text-sky-200' : ''}`}
          title="Warna Teks"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            saveSelection();
            setInlineError('');
            setActivePopover((prev) => (prev === 'color' ? null : 'color'));
          }}
        >
          <Palette className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          className={`${toolBtnCls} ${activePopover === 'highlight' ? 'bg-sky-500/30 text-sky-200' : ''}`}
          title="Stabilo (Sorotan Latar)"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            saveSelection();
            setInlineError('');
            setActivePopover((prev) => (prev === 'highlight' ? null : 'highlight'));
          }}
        >
          <Highlighter className="w-3.5 h-3.5" />
        </button>

        <span className="w-px h-5 bg-white/10 mx-0.5" />

        {/* Link & Gambar */}
        <button
          type="button"
          className={`${toolBtnCls} ${activePopover === 'link' ? 'bg-sky-500/30 text-sky-200' : ''}`}
          title="Sisipkan Link Aktif"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            handleOpenLinkPopover();
          }}
        >
          <Link2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          className={`${toolBtnCls} ${activePopover === 'image' ? 'bg-sky-500/30 text-sky-200' : ''}`}
          title="Sisipkan Gambar via URL"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            handleOpenImagePopover();
          }}
        >
          <ImageIcon className="w-3.5 h-3.5" />
        </button>

        <span className="w-px h-5 bg-white/10 mx-0.5" />

        {/* Alignment */}
        <button
          type="button"
          className={toolBtnCls}
          title="Rata Kiri"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            execCmd('justifyLeft');
          }}
        >
          <AlignLeft className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          className={toolBtnCls}
          title="Rata Tengah"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            execCmd('justifyCenter');
          }}
        >
          <AlignCenter className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          className={toolBtnCls}
          title="Rata Kanan"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            execCmd('justifyRight');
          }}
        >
          <AlignRight className="w-3.5 h-3.5" />
        </button>

        <span className="w-px h-5 bg-white/10 mx-0.5" />

        {/* List, Quote, HR, Clear Format */}
        <button
          type="button"
          className={toolBtnCls}
          title="Daftar Poin (Bullet)"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            execCmd('insertUnorderedList');
          }}
        >
          <List className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          className={toolBtnCls}
          title="Daftar Bernomor"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            execCmd('insertOrderedList');
          }}
        >
          <ListOrdered className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          className={toolBtnCls}
          title="Blok Kutipan"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            execCmd('formatBlock', 'blockquote');
          }}
        >
          <Quote className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          className={toolBtnCls}
          title="Garis Pemisah"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            execCmd('insertHorizontalRule');
          }}
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          className={toolBtnCls}
          title="Hapus Format Teks"
          disabled={mode !== 'visual'}
          onMouseDown={(e) => {
            e.preventDefault();
            execCmd('removeFormat');
          }}
        >
          <RemoveFormatting className="w-3.5 h-3.5" />
        </button>

        {/* Toggle Visual / Kode */}
        <button
          type="button"
          onClick={() => {
            setActivePopover(null);
            setInlineError('');
            setMode((prev) => {
              const next = prev === 'visual' ? 'source' : 'visual';
              if (next === 'visual') {
                lastEmittedRef.current = '';
              }
              return next;
            });
          }}
          className="ml-auto px-2.5 h-7 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/25 text-[10.5px] font-bold text-sky-200 flex items-center gap-1 cursor-pointer transition"
          title={mode === 'visual' ? 'Lihat / Edit Teks & Kode HTML' : 'Kembali ke Mode Visual'}
        >
          {mode === 'visual' ? (
            <>
              <Code2 className="w-3.5 h-3.5" />
              <span>HTML</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" />
              <span>Visual</span>
            </>
          )}
        </button>
      </div>

      {/* Inline Popover: Warna Teks */}
      {activePopover === 'color' && (
        <div className="px-3 py-2 border-b border-sky-200/15 bg-[#071522] flex flex-wrap items-center gap-2">
          <span className="text-[10.5px] font-bold text-sky-200 mr-1">Warna Teks:</span>
          {TEXT_COLORS.map((c) => (
            <button
              key={c.value}
              type="button"
              title={c.label}
              onMouseDown={(e) => {
                e.preventDefault();
                restoreSelection();
                document.execCommand('foreColor', false, c.value);
                emitFromEditor();
                setActivePopover(null);
              }}
              className="w-5 h-5 rounded-full border border-white/25 cursor-pointer hover:scale-110 transition"
              style={{ backgroundColor: c.value }}
            />
          ))}
        </div>
      )}

      {/* Inline Popover: Stabilo / Highlight */}
      {activePopover === 'highlight' && (
        <div className="px-3 py-2 border-b border-sky-200/15 bg-[#071522] flex flex-wrap items-center gap-2">
          <span className="text-[10.5px] font-bold text-sky-200 mr-1">Stabilo:</span>
          {HIGHLIGHT_COLORS.map((c) => (
            <button
              key={c.label}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                restoreSelection();
                document.execCommand('hiliteColor', false, c.value);
                emitFromEditor();
                setActivePopover(null);
              }}
              className="px-2 py-0.5 rounded-md border border-white/20 text-[10px] font-bold text-white cursor-pointer hover:border-sky-300"
              style={{ backgroundColor: c.value === 'transparent' ? '#0f172a' : c.value }}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}

      {/* Inline Panel: Sisipkan Link Aktif */}
      {activePopover === 'link' && (
        <div className="px-3 py-2.5 border-b border-sky-200/15 bg-[#071522] space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              value={linkText}
              onChange={(e) => setLinkText(e.target.value)}
              placeholder="Teks yang tampil (mis. Baca panduan ini)"
              className="px-2.5 py-1.5 rounded-lg bg-[#06111c] border border-sky-200/20 text-xs text-white"
            />
            <input
              type="url"
              value={linkUrl}
              onChange={(e) => {
                setLinkUrl(e.target.value);
                setInlineError('');
              }}
              placeholder="Alamat link (https://...)"
              className="px-2.5 py-1.5 rounded-lg bg-[#06111c] border border-sky-200/20 text-xs text-white"
            />
          </div>
          {inlineError && <p className="text-[11px] text-rose-300">{inlineError}</p>}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleInsertLink}
              className="px-3 py-1 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 text-[11px] font-extrabold cursor-pointer"
            >
              Sisipkan Link
            </button>
            <button
              type="button"
              onClick={() => {
                setActivePopover(null);
                setInlineError('');
              }}
              className="px-2.5 py-1 rounded-lg bg-white/10 text-slate-200 text-[11px] font-bold cursor-pointer"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {/* Inline Panel: Sisipkan Gambar via URL */}
      {activePopover === 'image' && (
        <div className="px-3 py-2.5 border-b border-sky-200/15 bg-[#071522] space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="url"
              value={imgUrl}
              onChange={(e) => {
                setImgUrl(e.target.value);
                setInlineError('');
              }}
              placeholder="URL Gambar (https://...)"
              className="px-2.5 py-1.5 rounded-lg bg-[#06111c] border border-sky-200/20 text-xs text-white"
            />
            <input
              type="text"
              value={imgAlt}
              onChange={(e) => setImgAlt(e.target.value)}
              placeholder="Keterangan gambar (opsional)"
              className="px-2.5 py-1.5 rounded-lg bg-[#06111c] border border-sky-200/20 text-xs text-white"
            />
          </div>
          {inlineError && <p className="text-[11px] text-rose-300">{inlineError}</p>}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleInsertImage}
              className="px-3 py-1 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-[11px] font-extrabold cursor-pointer"
            >
              Sisipkan Gambar
            </button>
            <button
              type="button"
              onClick={() => {
                setActivePopover(null);
                setInlineError('');
              }}
              className="px-2.5 py-1 rounded-lg bg-white/10 text-slate-200 text-[11px] font-bold cursor-pointer"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {/* Area Edit Visual atau Kode HTML */}
      {mode === 'visual' ? (
        <div
          id={id}
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          data-placeholder={placeholder}
          onInput={emitFromEditor}
          onPaste={(e) => {
            e.preventDefault();
            const htmlData = e.clipboardData.getData('text/html');
            const textData = e.clipboardData.getData('text/plain');
            const cleaned = htmlData ? sanitizeRichHtml(htmlData) : plainTextToHtml(textData);
            if (cleaned) {
              document.execCommand('insertHTML', false, cleaned);
              emitFromEditor();
            }
          }}
          onBlur={() => {
            saveSelection();
            emitFromEditor();
          }}
          className="min-h-[260px] max-h-[520px] overflow-y-auto px-4 py-3 text-xs sm:text-[13px] text-slate-100 leading-relaxed focus:outline-none [&_h2]:text-lg [&_h2]:font-extrabold [&_h2]:text-white [&_h2]:mt-4 [&_h2]:mb-1.5 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-sky-200 [&_h3]:mt-3 [&_h3]:mb-1 [&_p]:mb-2.5 [&_a]:text-sky-400 [&_a]:underline [&_a]:font-semibold [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-2 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:my-2 [&_ol]:space-y-1 [&_blockquote]:border-l-4 [&_blockquote]:border-sky-400/70 [&_blockquote]:bg-sky-500/10 [&_blockquote]:pl-3 [&_blockquote]:py-1.5 [&_blockquote]:my-3 [&_blockquote]:italic [&_hr]:border-white/20 [&_hr]:my-4 [&_img]:max-w-full [&_img]:rounded-xl [&_img]:my-3 [&_img]:border [&_img]:border-white/10 empty:before:content-[attr(data-placeholder)] empty:before:text-slate-500"
        />
      ) : (
        <textarea
          id={id}
          rows={12}
          value={value}
          onChange={(e) => {
            lastEmittedRef.current = '';
            onChange(e.target.value);
          }}
          placeholder={placeholder}
          className="w-full min-h-[260px] px-3 py-2.5 bg-[#06111c] text-xs text-sky-100 font-mono leading-relaxed focus:outline-none"
        />
      )}
    </div>
  );
};
