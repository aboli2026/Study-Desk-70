import React from 'react';
import {
  AlertCircle,
  Check,
  CircleDot,
  Crosshair,
  Eraser,
  Highlighter,
  Keyboard,
  Minimize2,
  MousePointer2,
  MousePointerClick,
  Pencil,
  Pipette,
  RotateCcw,
  Ruler,
  SquareDashedMousePointer,
  StickyNote,
  Trash2,
  X,
} from 'lucide-react';
import { CapsulePosition, ToolShortcuts } from '../types';
import { DEFAULT_SHORTCUTS, TOOL_SHORTCUT_LABELS, formatShortcutLabel } from '../utils/shortcuts';
import { FlatHandIcon } from './FlatHandIcon';

export type ActiveToolType =
  | 'hand'
  | 'select'
  | 'pen'
  | 'highlighter'
  | 'ruler'
  | 'eraser'
  | 'sticky-note';

export interface StudyToolCapsuleProps {
  toolbarRef: React.RefObject<HTMLDivElement | null>;
  capsulePosition: CapsulePosition;
  isVerticalCapsule: boolean;
  capsulePositionClasses: string;
  activeTool: ActiveToolType;
  isFocusMode: boolean;
  visiblePage: number;
  // Tool states & handlers
  onHandClick: () => void;
  onHandDoubleClick: () => void;
  isHandSettingsOpen: boolean;
  setIsHandSettingsOpen: (open: boolean) => void;

  onSelectClick: () => void;
  onSelectDoubleClick: () => void;
  isSelectSettingsOpen: boolean;
  setIsSelectSettingsOpen: (open: boolean) => void;
  selectMode: 'single' | 'group';
  onChangeSelectMode: (mode: 'single' | 'group') => void;

  onPenClick: () => void;
  onPenDoubleClick: () => void;
  isPenSettingsOpen: boolean;
  setIsPenSettingsOpen: (open: boolean) => void;
  penColor: string;
  setPenColor: (color: string) => void;
  penWidth: number;
  setPenWidth: (width: number) => void;

  onHighlighterClick: () => void;
  onHighlighterDoubleClick: () => void;
  isHighlighterSettingsOpen: boolean;
  setIsHighlighterSettingsOpen: (open: boolean) => void;
  highlighterColor: string;
  setHighlighterColor: (color: string) => void;
  highlighterWidth: number;
  setHighlighterWidth: (width: number) => void;
  autoStraighten: boolean;
  setAutoStraighten: React.Dispatch<React.SetStateAction<boolean>>;

  onRulerClick: () => void;
  onRulerDoubleClick: () => void;
  isRulerSettingsOpen: boolean;
  setIsRulerSettingsOpen: (open: boolean) => void;
  rulerColor: string;
  setRulerColor: (color: string) => void;
  rulerWidth: number;
  setRulerWidth: (width: number) => void;
  rulerLock90: boolean;
  setRulerLock90: React.Dispatch<React.SetStateAction<boolean>>;

  onEraserClick: () => void;
  onEraserDoubleClick: () => void;
  isEraserSettingsOpen: boolean;
  setIsEraserSettingsOpen: (open: boolean) => void;
  eraserMode: 'area' | 'object';
  setEraserMode: (mode: 'area' | 'object') => void;
  eraserSize: number;
  setEraserSize: (size: number) => void;
  onRequestClearPageAnnotations: () => void;

  onStickyNoteClick: () => void;
  onStickyNoteDoubleClick: () => void;
  isStickyNoteSettingsOpen: boolean;
  setIsStickyNoteSettingsOpen: (open: boolean) => void;

  onToggleFocusMode: () => void;

  // Shortcuts
  shortcuts: ToolShortcuts;
  listeningShortcutFor: keyof ToolShortcuts | null;
  setListeningShortcutFor: (tool: keyof ToolShortcuts | null) => void;
  duplicateShortcutInfo: {
    byTool: Partial<Record<keyof ToolShortcuts, (keyof ToolShortcuts)[]>>;
  };
  onResetShortcut: (tool: keyof ToolShortcuts, e?: React.MouseEvent) => void;
}

export const StudyToolCapsule: React.FC<StudyToolCapsuleProps> = ({
  toolbarRef,
  isVerticalCapsule,
  capsulePositionClasses,
  activeTool,
  isFocusMode,
  visiblePage,
  onHandClick,
  onHandDoubleClick,
  isHandSettingsOpen,
  setIsHandSettingsOpen,
  onSelectClick,
  onSelectDoubleClick,
  isSelectSettingsOpen,
  setIsSelectSettingsOpen,
  selectMode,
  onChangeSelectMode,
  onPenClick,
  onPenDoubleClick,
  isPenSettingsOpen,
  setIsPenSettingsOpen,
  penColor,
  setPenColor,
  penWidth,
  setPenWidth,
  onHighlighterClick,
  onHighlighterDoubleClick,
  isHighlighterSettingsOpen,
  setIsHighlighterSettingsOpen,
  highlighterColor,
  setHighlighterColor,
  highlighterWidth,
  setHighlighterWidth,
  autoStraighten,
  setAutoStraighten,
  onRulerClick,
  onRulerDoubleClick,
  isRulerSettingsOpen,
  setIsRulerSettingsOpen,
  rulerColor,
  setRulerColor,
  rulerWidth,
  setRulerWidth,
  rulerLock90,
  setRulerLock90,
  onEraserClick,
  onEraserDoubleClick,
  isEraserSettingsOpen,
  setIsEraserSettingsOpen,
  eraserMode,
  setEraserMode,
  eraserSize,
  setEraserSize,
  onRequestClearPageAnnotations,
  onStickyNoteClick,
  onStickyNoteDoubleClick,
  isStickyNoteSettingsOpen,
  setIsStickyNoteSettingsOpen,
  onToggleFocusMode,
  shortcuts,
  listeningShortcutFor,
  setListeningShortcutFor,
  duplicateShortcutInfo,
  onResetShortcut,
}) => {
  const getToolButtonClasses = (tool: ActiveToolType) => {
    const isActive = activeTool === tool;
    const sizeClasses = isVerticalCapsule
      ? 'w-9 h-9 sm:w-10 sm:h-10 p-0'
      : 'gap-1.5 px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap';

    let stateClasses: string;
    if (isActive) {
      if (tool === 'select' && selectMode === 'group') {
        stateClasses = 'bg-blue-600 text-white shadow-sm shadow-blue-600/30';
      } else if (tool === 'eraser' && eraserMode === 'object') {
        stateClasses = 'bg-amber-600 text-white shadow-sm shadow-amber-600/30';
      } else {
        stateClasses = 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-sm';
      }
    } else {
      stateClasses =
        'text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-neutral-800';
    }

    return `relative flex items-center justify-center rounded-full cursor-pointer shrink-0 ios-spring-tool ${sizeClasses} ${stateClasses}`;
  };

  const renderShortcutSettingRow = (tool: keyof ToolShortcuts, extraMarginTop = false) => {
    const conflicts = duplicateShortcutInfo.byTool[tool] || [];
    const isDuplicate = conflicts.length > 0;
    const isListening = listeningShortcutFor === tool;

    return (
      <div
        className={`pt-2.5 border-t border-neutral-200 dark:border-neutral-800 ${
          extraMarginTop ? 'mt-3' : 'mt-1'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Keyboard
              className={`w-3.5 h-3.5 ${
                isDuplicate && !isListening
                  ? 'text-rose-500 dark:text-rose-400'
                  : 'text-neutral-500 dark:text-neutral-400'
              }`}
            />
            <span className="text-[11px] font-semibold text-neutral-700 dark:text-neutral-300">
              شورتکات کیبورد:
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              dir="ltr"
              onClick={() => setListeningShortcutFor(isListening ? null : tool)}
              className={`px-2.5 py-1 min-w-[38px] text-center text-xs font-mono font-bold rounded-lg cursor-pointer transition-all ${
                isListening
                  ? 'bg-amber-500 text-white ring-2 ring-amber-300/80 animate-pulse shadow-xs'
                  : isDuplicate
                    ? 'bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-300 ring-1 ring-rose-500/40'
                    : 'bg-neutral-100 hover:bg-neutral-200/80 dark:bg-neutral-800 dark:hover:bg-neutral-700 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100'
              }`}
              title="کلیک کنید و یک کلید کیبورد را فشار دهید (انگلیسی یا فارسی)"
            >
              {isListening ? 'فشار دهید...' : formatShortcutLabel(shortcuts[tool])}
            </button>
            {shortcuts[tool] !== DEFAULT_SHORTCUTS[tool] && (
              <button
                type="button"
                onClick={(e) => onResetShortcut(tool, e)}
                className="p-1.5 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer transition-colors"
                title="بازنشانی شورتکات به پیش‌فرض"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
        {isDuplicate && !isListening && (
          <div className="mt-1.5 flex items-center gap-1 text-[10px] font-medium text-rose-600 dark:text-rose-400">
            <AlertCircle className="w-3 h-3 shrink-0" />
            <span>
              تکراری با: {conflicts.map((t) => TOOL_SHORTCUT_LABELS[t]).join('، ')}
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderPopoverHeader = (icon: React.ReactNode, title: string, onClose: () => void) => (
    <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-neutral-200 dark:border-neutral-800">
      <div className="flex items-center gap-2 min-w-0">
        <span className="w-6 h-6 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center shrink-0 text-neutral-800 dark:text-neutral-100">
          {icon}
        </span>
        <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100 truncate">
          {title}
        </span>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="w-7 h-7 rounded-full bg-neutral-100 hover:bg-rose-50 text-neutral-500 hover:text-rose-600 dark:bg-neutral-800 dark:hover:bg-rose-950/60 dark:text-neutral-400 dark:hover:text-rose-400 flex items-center justify-center cursor-pointer shrink-0 transition-colors ios-spring-btn"
        title="بستن تنظیمات"
      >
        <X className="w-3.5 h-3.5 stroke-[2.25]" />
      </button>
    </div>
  );

  const dividerClass = isVerticalCapsule
    ? 'w-5 h-px bg-neutral-200 dark:bg-neutral-700 shrink-0 my-0.5'
    : 'w-px h-4 bg-neutral-200 dark:bg-neutral-700 shrink-0';

  const popoverPanelClasses =
    'w-72 sm:w-80 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-[0_24px_60px_-8px_rgba(0,0,0,0.26)] dark:shadow-[0_24px_60px_-8px_rgba(0,0,0,0.75)] rounded-3xl p-4 whitespace-normal ios-popover-bubble';

  const subcardClass =
    'bg-neutral-50 hover:bg-neutral-100 dark:bg-neutral-800 dark:hover:bg-neutral-700 border border-neutral-200 dark:border-neutral-700 transition-colors';

  const wellClass = 'bg-neutral-100 dark:bg-neutral-800';

  return (
    <div
      ref={toolbarRef}
      role="toolbar"
      aria-label="کپسول ابزار مطالعه"
      className={`absolute z-40 flex items-center select-none animate-ios-jelly overflow-visible transition-[top,bottom,left,right] duration-200 max-w-[calc(100vw-16px)] sm:max-w-fit bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-[0_14px_34px_-4px_rgba(0,0,0,0.16),0_4px_12px_-2px_rgba(0,0,0,0.08)] dark:shadow-[0_14px_34px_-4px_rgba(0,0,0,0.68)] ${
        isVerticalCapsule
          ? 'px-1.5 sm:px-2 py-2 sm:py-2.5 rounded-[26px] sm:rounded-[30px] gap-1 sm:gap-1.5'
          : 'px-1.5 sm:px-2 py-1.5 rounded-full gap-1 sm:gap-1'
      } ${capsulePositionClasses}`}
    >
      {/* 1. Hand Tool */}
      <div className="relative shrink-0">
        <button
          type="button"
          aria-pressed={activeTool === 'hand' ? true : undefined}
          onClick={onHandClick}
          onDoubleClick={onHandDoubleClick}
          className={getToolButtonClasses('hand')}
          title={`ابزار دست (نشانگر و جابه‌جایی صفحه) [${formatShortcutLabel(shortcuts.hand)}]`}
        >
          <FlatHandIcon className="w-4 h-4 shrink-0" />
          {!isVerticalCapsule && (
            <span
              className={
                activeTool === 'hand'
                  ? 'inline whitespace-nowrap text-xs font-semibold'
                  : 'hidden xl:inline whitespace-nowrap text-xs'
              }
            >
              دست
            </span>
          )}
        </button>

        <div className="ios-popover-anchor">
          <div
            className={`${popoverPanelClasses} ${
              isHandSettingsOpen
                ? 'ios-popover-bubble-open'
                : 'ios-popover-bubble-closed pointer-events-none invisible opacity-0'
            }`}
          >
            {renderPopoverHeader(
              <FlatHandIcon className="w-3.5 h-3.5" />,
              'تنظیمات ابزار دست',
              () => setIsHandSettingsOpen(false),
            )}
            <p className="text-[11px] text-neutral-600 dark:text-neutral-400 mb-3 leading-relaxed">
              با ابزار دست می‌توانید آزادانه در صفحات فایل PDF اسکرول کنید و صفحه را به هر جهت جابه‌جا نمایید.
            </p>
            {renderShortcutSettingRow('hand')}
          </div>
        </div>
      </div>

      <div className={dividerClass} />

      {/* 2. Select Tool */}
      <div className="relative shrink-0">
        <button
          type="button"
          aria-pressed={activeTool === 'select' ? true : undefined}
          onClick={onSelectClick}
          onDoubleClick={onSelectDoubleClick}
          className={getToolButtonClasses('select')}
          title={`ابزار سلکت (${
            selectMode === 'group' ? 'انتخاب گروهی - مستطیلی' : 'انتخاب تکی'
          }) [${formatShortcutLabel(shortcuts.select)}] (دوبار کلیک برای تنظیمات)`}
        >
          {selectMode === 'group' ? (
            <SquareDashedMousePointer className="w-4 h-4 shrink-0" />
          ) : (
            <MousePointer2 className="w-4 h-4 shrink-0" />
          )}
          {!isVerticalCapsule && (
            <span
              className={
                activeTool === 'select'
                  ? 'inline whitespace-nowrap text-xs font-semibold'
                  : 'hidden xl:inline whitespace-nowrap text-xs'
              }
            >
              {selectMode === 'group' ? 'سلکت گروهی' : 'سلکت'}
            </span>
          )}
        </button>

        <div className="ios-popover-anchor">
          <div
            className={`${popoverPanelClasses} ${
              isSelectSettingsOpen
                ? 'ios-popover-bubble-open'
                : 'ios-popover-bubble-closed pointer-events-none invisible opacity-0'
            }`}
          >
            {renderPopoverHeader(
              selectMode === 'group' ? (
                <SquareDashedMousePointer className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              ) : (
                <MousePointer2 className="w-3.5 h-3.5" />
              ),
              'تنظیمات ابزار سلکت',
              () => setIsSelectSettingsOpen(false),
            )}

            <div className="mb-3 space-y-2">
              <span className="text-[11px] font-bold text-neutral-600 dark:text-neutral-300 block mb-1">
                حالت انتخاب:
              </span>

              <button
                type="button"
                onClick={() => onChangeSelectMode('single')}
                className={`w-full flex items-start gap-2.5 p-2.5 rounded-2xl text-right cursor-pointer transition-all ${
                  selectMode === 'single'
                    ? 'bg-neutral-100 dark:bg-neutral-800 ring-1.5 ring-neutral-900 dark:ring-white/80 shadow-xs'
                    : subcardClass
                }`}
              >
                <div
                  className={`mt-0.5 p-1.5 rounded-xl shrink-0 ${
                    selectMode === 'single'
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-xs'
                      : `${wellClass} text-neutral-600 dark:text-neutral-300`
                  }`}
                >
                  <MousePointer2 className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
                      انتخاب تکی (کلیک روی ادیت)
                    </span>
                    {selectMode === 'single' && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-neutral-900 dark:text-white shrink-0">
                        <Check className="w-3 h-3" />
                        فعال
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5 leading-snug">
                    با کلیک روی هر خط، هایلایت یا یادداشت چسبان، همان مورد را انتخاب، جابه‌جا یا حذف کنید.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onChangeSelectMode('group')}
                className={`w-full flex items-start gap-2.5 p-2.5 rounded-2xl text-right cursor-pointer transition-all ${
                  selectMode === 'group'
                    ? 'bg-blue-50 dark:bg-blue-950/45 ring-1.5 ring-blue-500 shadow-[0_6px_18px_-4px_rgba(37,99,235,0.22)]'
                    : subcardClass
                }`}
              >
                <div
                  className={`mt-0.5 p-1.5 rounded-xl shrink-0 ${
                    selectMode === 'group'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : `${wellClass} text-neutral-600 dark:text-neutral-300`
                  }`}
                >
                  <SquareDashedMousePointer className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
                      انتخاب گروهی (کشیدن مستطیل)
                    </span>
                    {selectMode === 'group' && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 dark:text-blue-400 shrink-0">
                        <Check className="w-3 h-3" />
                        فعال
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5 leading-snug">
                    یک مستطیل روی صفحه بکشید تا هر خط، هایلایت و استیکی‌نوتی که داخل آن است با هم انتخاب، جابه‌جا یا تغییر اندازه شوند.
                  </p>
                </div>
              </button>
            </div>

            {renderShortcutSettingRow('select', true)}
          </div>
        </div>
      </div>

      <div className={dividerClass} />

      {/* 3. Pen Tool */}
      <div className="relative shrink-0">
        <button
          type="button"
          aria-pressed={activeTool === 'pen' ? true : undefined}
          onClick={onPenClick}
          onDoubleClick={onPenDoubleClick}
          className={getToolButtonClasses('pen')}
          title={`ابزار مداد [${formatShortcutLabel(shortcuts.pen)}] (دوبار کلیک برای تنظیمات)`}
        >
          <Pencil className="w-4 h-4 shrink-0" />
          {!isVerticalCapsule && (
            <span
              className={
                activeTool === 'pen'
                  ? 'inline whitespace-nowrap text-xs font-semibold'
                  : 'hidden xl:inline whitespace-nowrap text-xs'
              }
            >
              مداد
            </span>
          )}
          <span
            className={`rounded-full ring-1 ring-black/15 dark:ring-white/25 shadow-2xs shrink-0 ${
              isVerticalCapsule ? 'absolute bottom-1 right-1 w-2 h-2' : 'w-2.5 h-2.5'
            }`}
            style={{ backgroundColor: penColor }}
          />
        </button>

        <div className="ios-popover-anchor">
          {(() => {
            const PEN_COLORS = [
              { hex: '#ef4444', label: 'قرمز' },
              { hex: '#2563eb', label: 'آبی' },
              { hex: '#16a34a', label: 'سبز' },
              { hex: '#171717', label: 'مشکی' },
              { hex: '#ffffff', label: 'سفید' },
              { hex: '#d97706', label: 'نارنجی' },
              { hex: '#9333ea', label: 'بنفش' },
            ];
            const PEN_WIDTH_PRESETS = [
              { size: 1, label: 'نازک' },
              { size: 2, label: 'معمولی' },
              { size: 4, label: 'متوسط' },
              { size: 8, label: 'ضخیم' },
            ];
            const normalizedPen = penColor.toLowerCase();
            const matchedPreset = PEN_COLORS.find((c) => c.hex.toLowerCase() === normalizedPen);
            const isCustomColor = !matchedPreset;

            const parseHexLuminance = (hex: string): number => {
              const clean = hex.replace('#', '').trim();
              if (!/^[0-9a-fA-F]{6}$/.test(clean)) return 0.3;
              const r = parseInt(clean.slice(0, 2), 16) / 255;
              const g = parseInt(clean.slice(2, 4), 16) / 255;
              const b = parseInt(clean.slice(4, 6), 16) / 255;
              return 0.2126 * r + 0.7152 * g + 0.0722 * b;
            };
            const isLightColor = (hex: string) => parseHexLuminance(hex) > 0.72;
            const isPenLight = isLightColor(penColor);
            const isPenDark = parseHexLuminance(penColor) < 0.08;
            const sliderPercent = ((Math.min(12, Math.max(1, penWidth)) - 1) / 11) * 100;

            return (
              <div
                className={`${popoverPanelClasses} !w-[296px] sm:!w-[324px] ${
                  isPenSettingsOpen
                    ? 'ios-popover-bubble-open'
                    : 'ios-popover-bubble-closed pointer-events-none invisible opacity-0'
                }`}
              >
                {/* Header */}
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-neutral-100 dark:border-neutral-800/90">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                        isPenLight
                          ? 'bg-neutral-900 border-neutral-800 text-white'
                          : isPenDark
                            ? 'bg-neutral-900 dark:bg-white border-neutral-800 dark:border-neutral-200 text-white dark:text-neutral-900'
                            : 'border-black/10 dark:border-white/15 text-white shadow-xs'
                      }`}
                      style={
                        !isPenLight && !isPenDark
                          ? { backgroundColor: penColor }
                          : undefined
                      }
                    >
                      <Pencil className="w-4 h-4 stroke-[2.1]" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[13px] font-bold text-neutral-900 dark:text-neutral-100 leading-tight truncate">
                        تنظیمات مداد
                      </span>
                      <span className="block text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums mt-0.5 truncate">
                        {matchedPreset ? matchedPreset.label : 'رنگ دلخواه'} · {penWidth} px
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPenSettingsOpen(false)}
                    className="w-7 h-7 rounded-full bg-neutral-100 hover:bg-rose-50 text-neutral-500 hover:text-rose-600 dark:bg-neutral-800 dark:hover:bg-rose-950/60 dark:text-neutral-400 dark:hover:text-rose-400 flex items-center justify-center cursor-pointer shrink-0 transition-colors duration-150"
                    title="بستن تنظیمات"
                    aria-label="بستن تنظیمات مداد"
                  >
                    <X className="w-3.5 h-3.5 stroke-[2.25]" />
                  </button>
                </div>

                {/* Live Curved Ink Stroke Preview Pad */}
                <div
                  className={`relative h-14 rounded-2xl border overflow-hidden mb-3.5 flex items-center justify-center transition-colors duration-150 ${
                    isPenLight
                      ? 'bg-neutral-900 border-neutral-800'
                      : 'bg-neutral-50 dark:bg-neutral-800/75 border-neutral-200/80 dark:border-neutral-700/70'
                  }`}
                  style={{
                    backgroundImage: isPenLight
                      ? 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)'
                      : 'radial-gradient(rgba(120,120,128,0.18) 1px, transparent 1px)',
                    backgroundSize: '12px 12px',
                  }}
                >
                  <svg
                    viewBox="0 0 260 48"
                    className="w-full h-full px-3"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 18 32 C 52 8, 86 40, 126 22 C 162 6, 194 34, 240 16"
                      stroke={penColor}
                      strokeWidth={Math.max(1, penWidth)}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Ink Color Palette */}
                <div className="mb-3.5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-300">
                      رنگ جوهر
                    </span>
                    <span
                      dir={matchedPreset ? 'rtl' : 'ltr'}
                      className={`text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums ${
                        matchedPreset ? 'font-medium' : 'font-mono uppercase'
                      }`}
                    >
                      {matchedPreset ? matchedPreset.label : penColor.toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-8 gap-1.5 items-center justify-items-center p-2 rounded-2xl bg-neutral-100/90 dark:bg-neutral-800/70">
                    {PEN_COLORS.map((c) => {
                      const isSelected = normalizedPen === c.hex.toLowerCase();
                      const lightSwatch = isLightColor(c.hex);
                      return (
                        <button
                          key={c.hex}
                          type="button"
                          onClick={() => setPenColor(c.hex)}
                          aria-label={c.label}
                          aria-pressed={isSelected}
                          style={{
                            backgroundColor: c.hex,
                            boxShadow: lightSwatch
                              ? 'inset 0 0 0 1px rgba(0,0,0,0.14)'
                              : 'inset 0 1px 0 rgba(255,255,255,0.28), 0 1px 2px rgba(0,0,0,0.14)',
                          }}
                          className={`w-7 h-7 rounded-full cursor-pointer relative flex items-center justify-center transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-white ${
                            isSelected
                              ? 'ring-2 ring-offset-2 ring-neutral-900 dark:ring-white ring-offset-neutral-100 dark:ring-offset-neutral-800 scale-105'
                              : 'hover:scale-110 active:scale-95'
                          }`}
                          title={c.label}
                        >
                          {isSelected && (
                            <Check
                              className={`w-3.5 h-3.5 stroke-[3] ${
                                lightSwatch ? 'text-neutral-900' : 'text-white'
                              }`}
                            />
                          )}
                        </button>
                      );
                    })}

                    <label
                      className={`w-7 h-7 rounded-full cursor-pointer relative flex items-center justify-center transition-transform duration-150 p-[2px] ${
                        isCustomColor
                          ? 'ring-2 ring-offset-2 ring-neutral-900 dark:ring-white ring-offset-neutral-100 dark:ring-offset-neutral-800 scale-105'
                          : 'hover:scale-110 active:scale-95'
                      }`}
                      style={{
                        background:
                          'conic-gradient(from 180deg, #ef4444, #f59e0b, #10b981, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)',
                      }}
                      title="انتخاب رنگ دلخواه"
                    >
                      <span
                        className={`w-full h-full rounded-full flex items-center justify-center ${
                          isCustomColor
                            ? ''
                            : 'bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-200'
                        }`}
                        style={isCustomColor ? { backgroundColor: penColor } : undefined}
                      >
                        {isCustomColor ? (
                          <Check
                            className={`w-3 h-3 stroke-[3] ${
                              isPenLight ? 'text-neutral-900' : 'text-white'
                            }`}
                          />
                        ) : (
                          <Pipette className="w-3 h-3 stroke-[2.2]" />
                        )}
                      </span>
                      <input
                        type="color"
                        value={penColor}
                        onChange={(e) => setPenColor(e.target.value)}
                        aria-label="انتخاب رنگ دلخواه مداد"
                        className="absolute opacity-0 inset-0 cursor-pointer"
                      />
                    </label>
                  </div>
                </div>

                {/* Stroke Thickness Controls */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-300">
                      ضخامت خط
                    </span>
                    <span
                      dir="ltr"
                      className="text-xs font-mono font-bold text-neutral-900 dark:text-neutral-100 tabular-nums"
                    >
                      {penWidth} px
                    </span>
                  </div>

                  {/* Quick Nib Presets */}
                  <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-neutral-100/90 dark:bg-neutral-800/70 mb-3">
                    {PEN_WIDTH_PRESETS.map((preset) => {
                      const isPresetActive = penWidth === preset.size;
                      const dotSize = Math.min(13, Math.max(3, Math.round(preset.size * 1.4) + 2));
                      return (
                        <button
                          key={preset.size}
                          type="button"
                          onClick={() => setPenWidth(preset.size)}
                          aria-pressed={isPresetActive}
                          className={`flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-xl cursor-pointer transition-all duration-150 whitespace-nowrap ${
                            isPresetActive
                              ? 'bg-white dark:bg-neutral-900 text-neutral-950 dark:text-white shadow-xs ring-1 ring-black/5 dark:ring-white/10'
                              : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-white/60 dark:hover:bg-neutral-900/40'
                          }`}
                          title={`${preset.label} (${preset.size} px)`}
                        >
                          <span
                            className={`w-5 h-4 flex items-center justify-center rounded-md ${
                              isPenLight ? 'bg-neutral-900/90' : ''
                            }`}
                          >
                            <span
                              className="rounded-full transition-colors"
                              style={{
                                width: `${dotSize}px`,
                                height: `${dotSize}px`,
                                backgroundColor: penColor,
                              }}
                            />
                          </span>
                          <span className="text-[10px] font-semibold leading-none">
                            {preset.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Precision Custom-Filled Slider */}
                  <div className="relative h-5 flex items-center">
                    <div className="absolute inset-x-0 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden pointer-events-none">
                      <div
                        className="h-full rounded-full transition-[width,background-color] duration-75"
                        style={{
                          width: `${sliderPercent}%`,
                          backgroundColor: isPenLight ? '#737373' : penColor,
                          marginInlineEnd: 'auto',
                        }}
                      />
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="12"
                      step="1"
                      value={penWidth}
                      onChange={(e) => setPenWidth(Number(e.target.value))}
                      aria-label="تنظیم دقیق ضخامت مداد"
                      className="relative z-10 w-full h-5 bg-transparent cursor-pointer"
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[10px] text-neutral-400 dark:text-neutral-500 tabular-nums">
                    <span>نازک · ۱ px</span>
                    <span>ضخیم · ۱۲ px</span>
                  </div>
                </div>

                {renderShortcutSettingRow('pen', true)}
              </div>
            );
          })()}
        </div>
      </div>

      <div className={dividerClass} />

      {/* 4. Highlighter Tool */}
      <div className="relative shrink-0">
        <button
          type="button"
          aria-pressed={activeTool === 'highlighter' ? true : undefined}
          onClick={onHighlighterClick}
          onDoubleClick={onHighlighterDoubleClick}
          className={getToolButtonClasses('highlighter')}
          title={`ابزار هایلایتر [${formatShortcutLabel(shortcuts.highlighter)}] (دوبار کلیک برای تنظیمات)`}
        >
          <Highlighter className="w-4 h-4 shrink-0" />
          {!isVerticalCapsule && (
            <span
              className={
                activeTool === 'highlighter'
                  ? 'inline whitespace-nowrap text-xs font-semibold'
                  : 'hidden xl:inline whitespace-nowrap text-xs'
              }
            >
              هایلایت
            </span>
          )}
          <span
            className={`rounded-full ring-1 ring-black/15 dark:ring-white/25 shadow-2xs shrink-0 ${
              isVerticalCapsule ? 'absolute bottom-1 right-1 w-2 h-2' : 'w-2.5 h-2.5'
            }`}
            style={{ backgroundColor: highlighterColor }}
          />
        </button>

        <div className="ios-popover-anchor">
          {(() => {
            const HIGHLIGHTER_COLORS = [
              { hex: '#ffea00', label: 'زرد فسفری' },
              { hex: '#00e676', label: 'سبز فسفری' },
              { hex: '#00e5ff', label: 'آبی فیروزه‌ای' },
              { hex: '#ff2d87', label: 'صورتی نئونی' },
              { hex: '#ff6d00', label: 'نارنجی تابان' },
              { hex: '#b347ff', label: 'بنفش الکتریک' },
            ];
            const HIGHLIGHTER_WIDTH_PRESETS = [
              { size: 12, label: 'باریک' },
              { size: 18, label: 'معمولی' },
              { size: 24, label: 'پهن' },
              { size: 32, label: 'خیلی پهن' },
            ];
            const normalizedHighlighter = highlighterColor.toLowerCase();
            const matchedPreset = HIGHLIGHTER_COLORS.find(
              (c) => c.hex.toLowerCase() === normalizedHighlighter
            );
            const isCustomColor = !matchedPreset;

            const parseLum = (hex: string): number => {
              const clean = hex.replace('#', '').trim();
              if (!/^[0-9a-fA-F]{6}$/.test(clean)) return 0.5;
              const r = parseInt(clean.slice(0, 2), 16) / 255;
              const g = parseInt(clean.slice(2, 4), 16) / 255;
              const b = parseInt(clean.slice(4, 6), 16) / 255;
              return 0.2126 * r + 0.7152 * g + 0.0722 * b;
            };
            const isColorLight = (hex: string) => parseLum(hex) > 0.62;
            const isHighlighterLight = isColorLight(highlighterColor);
            const sliderPercent = ((Math.min(36, Math.max(8, highlighterWidth)) - 8) / 28) * 100;
            const previewSwathHeight = Math.min(30, Math.max(8, highlighterWidth));

            return (
              <div
                className={`${popoverPanelClasses} !w-[296px] sm:!w-[324px] ${
                  isHighlighterSettingsOpen
                    ? 'ios-popover-bubble-open'
                    : 'ios-popover-bubble-closed pointer-events-none invisible opacity-0'
                }`}
              >
                {/* Header */}
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-neutral-100 dark:border-neutral-800/90">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border border-black/10 dark:border-white/15 shadow-xs transition-colors ${
                        isHighlighterLight ? 'text-neutral-900' : 'text-white'
                      }`}
                      style={{ backgroundColor: highlighterColor }}
                    >
                      <Highlighter className="w-4 h-4 stroke-[2.1]" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[13px] font-bold text-neutral-900 dark:text-neutral-100 leading-tight truncate">
                        تنظیمات هایلایتر
                      </span>
                      <span className="block text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums mt-0.5 truncate">
                        {matchedPreset ? matchedPreset.label : 'رنگ دلخواه'} · {highlighterWidth} px
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsHighlighterSettingsOpen(false)}
                    className="w-7 h-7 rounded-full bg-neutral-100 hover:bg-rose-50 text-neutral-500 hover:text-rose-600 dark:bg-neutral-800 dark:hover:bg-rose-950/60 dark:text-neutral-400 dark:hover:text-rose-400 flex items-center justify-center cursor-pointer shrink-0 transition-colors duration-150"
                    title="بستن تنظیمات"
                    aria-label="بستن تنظیمات هایلایتر"
                  >
                    <X className="w-3.5 h-3.5 stroke-[2.25]" />
                  </button>
                </div>

                {/* Live Ruled-Paper Highlight Preview */}
                <div
                  className="relative h-14 rounded-2xl border border-neutral-200/80 dark:border-neutral-700/70 bg-neutral-50 dark:bg-neutral-800/75 overflow-hidden mb-3.5 flex items-center justify-center px-4"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(to bottom, transparent, transparent 13px, rgba(120,120,128,0.12) 13px, rgba(120,120,128,0.12) 14px)',
                  }}
                >
                  {autoStraighten ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-7 rounded-[5px] transition-all duration-150"
                      style={{
                        height: `${previewSwathHeight}px`,
                        backgroundColor: highlighterColor,
                        opacity: 0.45,
                      }}
                    />
                  ) : (
                    <svg
                      viewBox="0 0 260 48"
                      className="absolute inset-0 w-full h-full px-3 pointer-events-none"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M 22 25 C 66 20, 118 30, 168 23 C 202 19, 224 27, 238 24"
                        stroke={highlighterColor}
                        strokeOpacity={0.45}
                        strokeWidth={previewSwathHeight}
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                  <span className="relative z-10 text-[13px] font-bold text-neutral-900 dark:text-neutral-50 select-none">
                    متن نمونه جزوه برای هایلایت
                  </span>
                </div>

                {/* Auto-Straighten Toggle */}
                <div className="mb-3.5 p-2.5 rounded-2xl bg-neutral-50 dark:bg-neutral-800/65 border border-neutral-200/80 dark:border-neutral-700/70 flex items-center justify-between gap-3">
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
                        صاف کردن خودکار
                      </span>
                      <span
                        className={`text-[10px] font-bold ${
                          autoStraighten
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-neutral-400 dark:text-neutral-500'
                        }`}
                      >
                        {autoStraighten ? 'روشن' : 'خاموش'}
                      </span>
                    </div>
                    <span className="text-[10px] text-neutral-500 dark:text-neutral-400 leading-tight mt-0.5">
                      تبدیل لرزش دست به خط صاف روی متن
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={autoStraighten}
                    onClick={() => setAutoStraighten((prev) => !prev)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full p-0.5 transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-neutral-200 ${
                      autoStraighten ? 'bg-[#34C759]' : 'bg-neutral-300 dark:bg-neutral-700'
                    }`}
                    title={autoStraighten ? 'صاف کردن خودکار: روشن' : 'صاف کردن خودکار: خاموش'}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transform transition-transform duration-200 ease-in-out ${
                        autoStraighten ? '-translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Highlighter Color Palette */}
                <div className="mb-3.5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-300">
                      رنگ هایلایت
                    </span>
                    <span
                      dir={matchedPreset ? 'rtl' : 'ltr'}
                      className={`text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums ${
                        matchedPreset ? 'font-medium' : 'font-mono uppercase'
                      }`}
                    >
                      {matchedPreset ? matchedPreset.label : highlighterColor.toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-7 gap-1.5 items-center justify-items-center p-2 rounded-2xl bg-neutral-100/90 dark:bg-neutral-800/70">
                    {HIGHLIGHTER_COLORS.map((c) => {
                      const isSelected = normalizedHighlighter === c.hex.toLowerCase();
                      const lightSwatch = isColorLight(c.hex);
                      return (
                        <button
                          key={c.hex}
                          type="button"
                          onClick={() => setHighlighterColor(c.hex)}
                          aria-label={c.label}
                          aria-pressed={isSelected}
                          style={{
                            backgroundColor: c.hex,
                            boxShadow:
                              'inset 0 1px 0 rgba(255,255,255,0.38), 0 1px 2px rgba(0,0,0,0.14)',
                          }}
                          className={`w-7 h-7 rounded-full cursor-pointer relative flex items-center justify-center transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-white ${
                            isSelected
                              ? 'ring-2 ring-offset-2 ring-neutral-900 dark:ring-white ring-offset-neutral-100 dark:ring-offset-neutral-800 scale-105'
                              : 'hover:scale-110 active:scale-95'
                          }`}
                          title={c.label}
                        >
                          {isSelected && (
                            <Check
                              className={`w-3.5 h-3.5 stroke-[3] ${
                                lightSwatch ? 'text-neutral-900' : 'text-white'
                              }`}
                            />
                          )}
                        </button>
                      );
                    })}

                    <label
                      className={`w-7 h-7 rounded-full cursor-pointer relative flex items-center justify-center transition-transform duration-150 p-[2px] ${
                        isCustomColor
                          ? 'ring-2 ring-offset-2 ring-neutral-900 dark:ring-white ring-offset-neutral-100 dark:ring-offset-neutral-800 scale-105'
                          : 'hover:scale-110 active:scale-95'
                      }`}
                      style={{
                        background:
                          'conic-gradient(from 180deg, #ffea00, #00e676, #00e5ff, #b347ff, #ff2d87, #ff6d00, #ffea00)',
                      }}
                      title="انتخاب رنگ دلخواه"
                    >
                      <span
                        className={`w-full h-full rounded-full flex items-center justify-center ${
                          isCustomColor
                            ? ''
                            : 'bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-200'
                        }`}
                        style={isCustomColor ? { backgroundColor: highlighterColor } : undefined}
                      >
                        {isCustomColor ? (
                          <Check
                            className={`w-3 h-3 stroke-[3] ${
                              isHighlighterLight ? 'text-neutral-900' : 'text-white'
                            }`}
                          />
                        ) : (
                          <Pipette className="w-3 h-3 stroke-[2.2]" />
                        )}
                      </span>
                      <input
                        type="color"
                        value={highlighterColor}
                        onChange={(e) => setHighlighterColor(e.target.value)}
                        aria-label="انتخاب رنگ دلخواه هایلایتر"
                        className="absolute opacity-0 inset-0 cursor-pointer"
                      />
                    </label>
                  </div>
                </div>

                {/* Highlighter Thickness Controls */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-300">
                      ضخامت هایلایت
                    </span>
                    <span
                      dir="ltr"
                      className="text-xs font-mono font-bold text-neutral-900 dark:text-neutral-100 tabular-nums"
                    >
                      {highlighterWidth} px
                    </span>
                  </div>

                  {/* Quick Marker Width Presets */}
                  <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-neutral-100/90 dark:bg-neutral-800/70 mb-3">
                    {HIGHLIGHTER_WIDTH_PRESETS.map((preset) => {
                      const isPresetActive = highlighterWidth === preset.size;
                      const barHeight = Math.min(12, Math.max(4, Math.round(preset.size * 0.36)));
                      return (
                        <button
                          key={preset.size}
                          type="button"
                          onClick={() => setHighlighterWidth(preset.size)}
                          aria-pressed={isPresetActive}
                          className={`flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-xl cursor-pointer transition-all duration-150 whitespace-nowrap ${
                            isPresetActive
                              ? 'bg-white dark:bg-neutral-900 text-neutral-950 dark:text-white shadow-xs ring-1 ring-black/5 dark:ring-white/10'
                              : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-white/60 dark:hover:bg-neutral-900/40'
                          }`}
                          title={`${preset.label} (${preset.size} px)`}
                        >
                          <span className="w-7 h-4 flex items-center justify-center">
                            <span
                              className="w-6 rounded-[3px] transition-colors"
                              style={{
                                height: `${barHeight}px`,
                                backgroundColor: highlighterColor,
                                opacity: 0.65,
                              }}
                            />
                          </span>
                          <span className="text-[10px] font-semibold leading-none">
                            {preset.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Precision Custom-Filled Slider */}
                  <div className="relative h-5 flex items-center">
                    <div className="absolute inset-x-0 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden pointer-events-none">
                      <div
                        className="h-full rounded-full transition-[width,background-color] duration-75"
                        style={{
                          width: `${sliderPercent}%`,
                          backgroundColor: highlighterColor,
                          marginInlineEnd: 'auto',
                        }}
                      />
                    </div>
                    <input
                      type="range"
                      min="8"
                      max="36"
                      step="2"
                      value={highlighterWidth}
                      onChange={(e) => setHighlighterWidth(Number(e.target.value))}
                      aria-label="تنظیم دقیق ضخامت هایلایتر"
                      className="relative z-10 w-full h-5 bg-transparent cursor-pointer"
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[10px] text-neutral-400 dark:text-neutral-500 tabular-nums">
                    <span>باریک · ۸ px</span>
                    <span>پهن · ۳۶ px</span>
                  </div>
                </div>

                {renderShortcutSettingRow('highlighter', true)}
              </div>
            );
          })()}
        </div>
      </div>

      <div className={dividerClass} />

      {/* 5. Ruler / Underline Tool */}
      <div className="relative shrink-0">
        <button
          type="button"
          aria-pressed={activeTool === 'ruler' ? true : undefined}
          onClick={onRulerClick}
          onDoubleClick={onRulerDoubleClick}
          className={getToolButtonClasses('ruler')}
          title={`ابزار خط‌کش / آندرلاین [${formatShortcutLabel(shortcuts.ruler)}] (دوبار کلیک برای تنظیمات)`}
        >
          <Ruler className="w-4 h-4 shrink-0" />
          {!isVerticalCapsule && (
            <span
              className={
                activeTool === 'ruler'
                  ? 'inline whitespace-nowrap text-xs font-semibold'
                  : 'hidden xl:inline whitespace-nowrap text-xs'
              }
            >
              خط‌کش
            </span>
          )}
          <span
            className={`rounded-full ring-1 ring-black/15 dark:ring-white/25 shadow-2xs shrink-0 ${
              isVerticalCapsule ? 'absolute bottom-1 right-1 w-2 h-2' : 'w-2.5 h-2.5'
            }`}
            style={{ backgroundColor: rulerColor }}
          />
        </button>

        <div className="ios-popover-anchor">
          {(() => {
            const RULER_COLORS = [
              { hex: '#2563eb', label: 'آبی' },
              { hex: '#ef4444', label: 'قرمز' },
              { hex: '#16a34a', label: 'سبز' },
              { hex: '#171717', label: 'مشکی' },
              { hex: '#ffffff', label: 'سفید' },
              { hex: '#d97706', label: 'نارنجی' },
              { hex: '#9333ea', label: 'بنفش' },
            ];
            const RULER_WIDTH_PRESETS = [
              { size: 1.5, label: 'باریک' },
              { size: 2.5, label: 'معمولی' },
              { size: 4, label: 'متوسط' },
              { size: 6.5, label: 'ضخیم' },
            ];
            const normalizedRuler = rulerColor.toLowerCase();
            const matchedPreset = RULER_COLORS.find(
              (c) => c.hex.toLowerCase() === normalizedRuler
            );
            const isCustomColor = !matchedPreset;

            const parseLum = (hex: string): number => {
              const clean = hex.replace('#', '').trim();
              if (!/^[0-9a-fA-F]{6}$/.test(clean)) return 0.3;
              const r = parseInt(clean.slice(0, 2), 16) / 255;
              const g = parseInt(clean.slice(2, 4), 16) / 255;
              const b = parseInt(clean.slice(4, 6), 16) / 255;
              return 0.2126 * r + 0.7152 * g + 0.0722 * b;
            };
            const isColorLight = (hex: string) => parseLum(hex) > 0.72;
            const isRulerLight = isColorLight(rulerColor);
            const isRulerDark = parseLum(rulerColor) < 0.08;
            const sliderPercent = ((Math.min(10, Math.max(1, rulerWidth)) - 1) / 9) * 100;

            return (
              <div
                className={`${popoverPanelClasses} !w-[296px] sm:!w-[324px] ${
                  isRulerSettingsOpen
                    ? 'ios-popover-bubble-open'
                    : 'ios-popover-bubble-closed pointer-events-none invisible opacity-0'
                }`}
              >
                {/* Header */}
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-neutral-100 dark:border-neutral-800/90">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                        isRulerLight
                          ? 'bg-neutral-900 border-neutral-800 text-white'
                          : isRulerDark
                            ? 'bg-neutral-900 dark:bg-white border-neutral-800 dark:border-neutral-200 text-white dark:text-neutral-900'
                            : 'border-black/10 dark:border-white/15 text-white shadow-xs'
                      }`}
                      style={
                        !isRulerLight && !isRulerDark
                          ? { backgroundColor: rulerColor }
                          : undefined
                      }
                    >
                      <Ruler className="w-4 h-4 stroke-[2.1]" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[13px] font-bold text-neutral-900 dark:text-neutral-100 leading-tight truncate">
                        تنظیمات خط‌کش
                      </span>
                      <span className="block text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums mt-0.5 truncate">
                        {matchedPreset ? matchedPreset.label : 'رنگ دلخواه'} · {rulerWidth} px
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsRulerSettingsOpen(false)}
                    className="w-7 h-7 rounded-full bg-neutral-100 hover:bg-rose-50 text-neutral-500 hover:text-rose-600 dark:bg-neutral-800 dark:hover:bg-rose-950/60 dark:text-neutral-400 dark:hover:text-rose-400 flex items-center justify-center cursor-pointer shrink-0 transition-colors duration-150"
                    title="بستن تنظیمات"
                    aria-label="بستن تنظیمات خط‌کش"
                  >
                    <X className="w-3.5 h-3.5 stroke-[2.25]" />
                  </button>
                </div>

                {/* Live Drafting-Scale Line Preview */}
                <div
                  className={`relative h-14 rounded-2xl border overflow-hidden mb-3.5 flex items-center justify-center transition-colors duration-150 ${
                    isRulerLight
                      ? 'bg-neutral-900 border-neutral-800'
                      : 'bg-neutral-50 dark:bg-neutral-800/75 border-neutral-200/80 dark:border-neutral-700/70'
                  }`}
                >
                  {/* Top ruler tick strip */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-2.5 pointer-events-none opacity-60"
                    style={{
                      backgroundImage: isRulerLight
                        ? 'repeating-linear-gradient(to right, rgba(255,255,255,0.28) 0 1px, transparent 1px 8px), repeating-linear-gradient(to right, rgba(255,255,255,0.5) 0 1px, transparent 1px 32px)'
                        : 'repeating-linear-gradient(to right, rgba(120,120,128,0.24) 0 1px, transparent 1px 8px), repeating-linear-gradient(to right, rgba(120,120,128,0.45) 0 1px, transparent 1px 32px)',
                      backgroundSize: '100% 5px, 100% 10px',
                      backgroundRepeat: 'no-repeat',
                    }}
                  />
                  <svg
                    viewBox="0 0 260 48"
                    className="w-full h-full px-3 pt-1"
                    fill="none"
                    aria-hidden="true"
                  >
                    {rulerLock90 ? (
                      <>
                        {/* Subtle right-angle corner guide */}
                        <path
                          d="M 28 29 L 28 19 L 38 19"
                          stroke={isRulerLight ? 'rgba(255,255,255,0.24)' : 'rgba(120,120,128,0.32)'}
                          strokeWidth="1"
                          strokeDasharray="2 2"
                        />
                        <line
                          x1="28"
                          y1="29"
                          x2="232"
                          y2="29"
                          stroke={rulerColor}
                          strokeWidth={Math.max(1, rulerWidth)}
                          strokeLinecap="round"
                        />
                        <circle cx="28" cy="29" r="3" fill={rulerColor} />
                        <circle cx="232" cy="29" r="3" fill={rulerColor} />
                      </>
                    ) : (
                      <>
                        <line
                          x1="28"
                          y1="38"
                          x2="232"
                          y2="18"
                          stroke={rulerColor}
                          strokeWidth={Math.max(1, rulerWidth)}
                          strokeLinecap="round"
                        />
                        <circle cx="28" cy="38" r="3" fill={rulerColor} />
                        <circle cx="232" cy="18" r="3" fill={rulerColor} />
                      </>
                    )}
                  </svg>
                </div>

                {/* 90-Degree Lock Toggle */}
                <div className="flex items-center justify-between gap-3 p-2.5 mb-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-800/65 border border-neutral-200/80 dark:border-neutral-700/70">
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
                        قفل ۹۰ درجه
                      </span>
                      <span
                        className={`text-[10px] font-bold ${
                          rulerLock90
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-neutral-400 dark:text-neutral-500'
                        }`}
                      >
                        {rulerLock90 ? 'روشن' : 'خاموش'}
                      </span>
                    </div>
                    <span className="text-[10px] text-neutral-500 dark:text-neutral-400 leading-tight mt-0.5">
                      کشیدن خط کاملاً افقی یا عمودی بدون شیب
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={rulerLock90}
                    onClick={() => setRulerLock90((prev) => !prev)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full p-0.5 transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-neutral-200 ${
                      rulerLock90 ? 'bg-[#34C759]' : 'bg-neutral-300 dark:bg-neutral-700'
                    }`}
                    title={rulerLock90 ? 'قفل 90 درجه: روشن' : 'قفل 90 درجه: خاموش'}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transform transition-transform duration-200 ease-in-out ${
                        rulerLock90 ? '-translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Line Color Palette */}
                <div className="mb-3.5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-300">
                      رنگ خط
                    </span>
                    <span
                      dir={matchedPreset ? 'rtl' : 'ltr'}
                      className={`text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums ${
                        matchedPreset ? 'font-medium' : 'font-mono uppercase'
                      }`}
                    >
                      {matchedPreset ? matchedPreset.label : rulerColor.toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-8 gap-1.5 items-center justify-items-center p-2 rounded-2xl bg-neutral-100/90 dark:bg-neutral-800/70">
                    {RULER_COLORS.map((c) => {
                      const isSelected = normalizedRuler === c.hex.toLowerCase();
                      const lightSwatch = isColorLight(c.hex);
                      return (
                        <button
                          key={c.hex}
                          type="button"
                          onClick={() => setRulerColor(c.hex)}
                          aria-label={c.label}
                          aria-pressed={isSelected}
                          style={{
                            backgroundColor: c.hex,
                            boxShadow: lightSwatch
                              ? 'inset 0 0 0 1px rgba(0,0,0,0.14)'
                              : 'inset 0 1px 0 rgba(255,255,255,0.28), 0 1px 2px rgba(0,0,0,0.14)',
                          }}
                          className={`w-7 h-7 rounded-full cursor-pointer relative flex items-center justify-center transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-white ${
                            isSelected
                              ? 'ring-2 ring-offset-2 ring-neutral-900 dark:ring-white ring-offset-neutral-100 dark:ring-offset-neutral-800 scale-105'
                              : 'hover:scale-110 active:scale-95'
                          }`}
                          title={c.label}
                        >
                          {isSelected && (
                            <Check
                              className={`w-3.5 h-3.5 stroke-[3] ${
                                lightSwatch ? 'text-neutral-900' : 'text-white'
                              }`}
                            />
                          )}
                        </button>
                      );
                    })}

                    <label
                      className={`w-7 h-7 rounded-full cursor-pointer relative flex items-center justify-center transition-transform duration-150 p-[2px] ${
                        isCustomColor
                          ? 'ring-2 ring-offset-2 ring-neutral-900 dark:ring-white ring-offset-neutral-100 dark:ring-offset-neutral-800 scale-105'
                          : 'hover:scale-110 active:scale-95'
                      }`}
                      style={{
                        background:
                          'conic-gradient(from 180deg, #2563eb, #10b981, #f59e0b, #ef4444, #ec4899, #8b5cf6, #2563eb)',
                      }}
                      title="انتخاب رنگ دلخواه"
                    >
                      <span
                        className={`w-full h-full rounded-full flex items-center justify-center ${
                          isCustomColor
                            ? ''
                            : 'bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-200'
                        }`}
                        style={isCustomColor ? { backgroundColor: rulerColor } : undefined}
                      >
                        {isCustomColor ? (
                          <Check
                            className={`w-3 h-3 stroke-[3] ${
                              isRulerLight ? 'text-neutral-900' : 'text-white'
                            }`}
                          />
                        ) : (
                          <Pipette className="w-3 h-3 stroke-[2.2]" />
                        )}
                      </span>
                      <input
                        type="color"
                        value={rulerColor}
                        onChange={(e) => setRulerColor(e.target.value)}
                        aria-label="انتخاب رنگ دلخواه خط‌کش"
                        className="absolute opacity-0 inset-0 cursor-pointer"
                      />
                    </label>
                  </div>
                </div>

                {/* Line Thickness Controls */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-300">
                      ضخامت خط
                    </span>
                    <span
                      dir="ltr"
                      className="text-xs font-mono font-bold text-neutral-900 dark:text-neutral-100 tabular-nums"
                    >
                      {rulerWidth} px
                    </span>
                  </div>

                  {/* Quick Line Width Presets */}
                  <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-neutral-100/90 dark:bg-neutral-800/70 mb-3">
                    {RULER_WIDTH_PRESETS.map((preset) => {
                      const isPresetActive = rulerWidth === preset.size;
                      const barHeight = Math.min(8, Math.max(1.5, preset.size));
                      return (
                        <button
                          key={preset.size}
                          type="button"
                          onClick={() => setRulerWidth(preset.size)}
                          aria-pressed={isPresetActive}
                          className={`flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-xl cursor-pointer transition-all duration-150 whitespace-nowrap ${
                            isPresetActive
                              ? 'bg-white dark:bg-neutral-900 text-neutral-950 dark:text-white shadow-xs ring-1 ring-black/5 dark:ring-white/10'
                              : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-white/60 dark:hover:bg-neutral-900/40'
                          }`}
                          title={`${preset.label} (${preset.size} px)`}
                        >
                          <span
                            className={`w-7 h-4 flex items-center justify-center rounded-md ${
                              isRulerLight ? 'bg-neutral-900/90' : ''
                            }`}
                          >
                            <span
                              className="w-5 rounded-full transition-colors"
                              style={{
                                height: `${barHeight}px`,
                                backgroundColor: rulerColor,
                              }}
                            />
                          </span>
                          <span className="text-[10px] font-semibold leading-none">
                            {preset.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Precision Custom-Filled Slider */}
                  <div className="relative h-5 flex items-center">
                    <div className="absolute inset-x-0 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden pointer-events-none">
                      <div
                        className="h-full rounded-full transition-[width,background-color] duration-75"
                        style={{
                          width: `${sliderPercent}%`,
                          backgroundColor: isRulerLight ? '#737373' : rulerColor,
                          marginInlineEnd: 'auto',
                        }}
                      />
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      step="0.5"
                      value={rulerWidth}
                      onChange={(e) => setRulerWidth(Number(e.target.value))}
                      aria-label="تنظیم دقیق ضخامت خط‌کش"
                      className="relative z-10 w-full h-5 bg-transparent cursor-pointer"
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[10px] text-neutral-400 dark:text-neutral-500 tabular-nums">
                    <span>باریک · ۱ px</span>
                    <span>ضخیم · ۱۰ px</span>
                  </div>
                </div>

                {renderShortcutSettingRow('ruler', true)}
              </div>
            );
          })()}
        </div>
      </div>

      <div className={dividerClass} />

      {/* 6. Eraser Tool */}
      <div className="relative shrink-0">
        <button
          type="button"
          aria-pressed={activeTool === 'eraser' ? true : undefined}
          onClick={onEraserClick}
          onDoubleClick={onEraserDoubleClick}
          className={getToolButtonClasses('eraser')}
          title={`ابزار پاک‌کن (${
            eraserMode === 'object' ? 'حالت ادیت خاص' : 'حالت دایره‌ای'
          }) [${formatShortcutLabel(shortcuts.eraser)}] (دوبار کلیک برای تنظیمات)`}
        >
          {eraserMode === 'object' ? (
            <Crosshair
              className={`w-4 h-4 shrink-0 ${
                activeTool === 'eraser' ? 'text-amber-100' : 'text-amber-600 dark:text-amber-400'
              }`}
            />
          ) : (
            <Eraser className="w-4 h-4 shrink-0" />
          )}
          {!isVerticalCapsule && (
            <span
              className={
                activeTool === 'eraser'
                  ? 'inline whitespace-nowrap text-xs font-semibold'
                  : 'hidden xl:inline whitespace-nowrap text-xs'
              }
            >
              پاک‌کن
            </span>
          )}
        </button>

        <div className="ios-popover-anchor">
          <div
            className={`${popoverPanelClasses} ${
              isEraserSettingsOpen
                ? 'ios-popover-bubble-open'
                : 'ios-popover-bubble-closed pointer-events-none invisible opacity-0'
            }`}
          >
            {renderPopoverHeader(
              <Eraser className="w-3.5 h-3.5" />,
              'تنظیمات پاک‌کن',
              () => setIsEraserSettingsOpen(false),
            )}

            <div className="mb-3 space-y-2">
              <span className="text-[11px] font-bold text-neutral-600 dark:text-neutral-300 block mb-1">
                نوع عملکرد پاک‌کن:
              </span>

              <button
                type="button"
                onClick={() => setEraserMode('area')}
                className={`w-full flex items-start gap-2.5 p-2.5 rounded-2xl text-right cursor-pointer transition-all ${
                  eraserMode === 'area'
                    ? 'bg-rose-50 dark:bg-rose-950/45 ring-1.5 ring-rose-500 shadow-[0_6px_18px_-4px_rgba(244,63,94,0.20)]'
                    : subcardClass
                }`}
              >
                <div
                  className={`mt-0.5 p-1.5 rounded-xl shrink-0 ${
                    eraserMode === 'area'
                      ? 'bg-rose-500 text-white shadow-xs'
                      : `${wellClass} text-neutral-600 dark:text-neutral-300`
                  }`}
                >
                  <CircleDot className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
                      پاک‌کردن داخل دایره (ناحیه‌ای)
                    </span>
                    {eraserMode === 'area' && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-600 dark:text-rose-400 shrink-0">
                        <Check className="w-3 h-3" />
                        فعال
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5 leading-snug">
                    هر خط، هایلایت یا نوشته‌ای که داخل محدوده دایره قرار بگیرد پاک می‌شود.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setEraserMode('object')}
                className={`w-full flex items-start gap-2.5 p-2.5 rounded-2xl text-right cursor-pointer transition-all ${
                  eraserMode === 'object'
                    ? 'bg-amber-50 dark:bg-amber-950/45 ring-1.5 ring-amber-500 shadow-[0_6px_18px_-4px_rgba(245,158,11,0.20)]'
                    : subcardClass
                }`}
              >
                <div
                  className={`mt-0.5 p-1.5 rounded-xl shrink-0 ${
                    eraserMode === 'object'
                      ? 'bg-amber-500 text-white shadow-xs'
                      : `${wellClass} text-neutral-600 dark:text-neutral-300`
                  }`}
                >
                  <MousePointerClick className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
                      پاک‌کردن یک ادیت خاص (انتخابی)
                    </span>
                    {eraserMode === 'object' && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600 dark:text-amber-400 shrink-0">
                        <Check className="w-3 h-3" />
                        فعال
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5 leading-snug">
                    با کلیک روی یک خط یا یادداشت خاص، فقط همان ادیت انتخاب‌شده پاک می‌شود.
                  </p>
                </div>
              </button>
            </div>

            {eraserMode === 'area' && (
              <div className={`p-2.5 mb-3 ${subcardClass} rounded-2xl`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-neutral-700 dark:text-neutral-200">
                    اندازه دایره پاک‌کن:
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-neutral-600 dark:text-neutral-300 tabular-nums">
                    {eraserSize}px
                  </span>
                </div>

                <div className="flex gap-1.5 mb-2.5">
                  {[
                    { label: 'ریز', size: 16 },
                    { label: 'متوسط', size: 28 },
                    { label: 'بزرگ', size: 48 },
                  ].map((preset) => (
                    <button
                      key={preset.size}
                      type="button"
                      onClick={() => setEraserSize(preset.size)}
                      className={`flex-1 py-1 text-[11px] font-semibold rounded-xl cursor-pointer transition-all tabular-nums whitespace-nowrap ${
                        eraserSize === preset.size
                          ? 'bg-rose-500 text-white shadow-xs'
                          : 'bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                      }`}
                    >
                      {preset.label} ({preset.size})
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="12"
                    max="64"
                    step="2"
                    value={eraserSize}
                    onChange={(e) => setEraserSize(Number(e.target.value))}
                    className="flex-1 accent-rose-500 cursor-pointer h-1.5 bg-neutral-200 dark:bg-neutral-700 rounded-lg appearance-none"
                  />
                  <div className="w-8 h-8 flex items-center justify-center shrink-0">
                    <div
                      style={{
                        width: `${Math.min(30, Math.max(8, eraserSize * 0.6))}px`,
                        height: `${Math.min(30, Math.max(8, eraserSize * 0.6))}px`,
                      }}
                      className="rounded-full border-2 border-rose-500 bg-rose-500/20"
                    />
                  </div>
                </div>
              </div>
            )}

            {eraserMode === 'object' && (
              <div className="p-2.5 mb-3 bg-amber-50 dark:bg-amber-950/40 ring-1 ring-amber-500/30 rounded-2xl text-amber-900 dark:text-amber-200">
                <div className="flex items-center gap-1.5 font-bold text-[11px] text-amber-800 dark:text-amber-200 mb-1">
                  <Crosshair className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>راهنمای حالت ادیت خاص:</span>
                </div>
                <p className="text-[11px] text-amber-800/90 dark:text-amber-200/90 leading-relaxed">
                  نشانگر را روی خط، هایلایت یا یادداشت موردنظر ببرید تا کادر هدف قرمز نمایان شود؛ با یک کلیک تنها همان ادیت حذف شده و بقیه ادیت‌ها دست‌نخورده باقی می‌مانند.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={onRequestClearPageAnnotations}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold text-rose-600 hover:text-white bg-rose-50 hover:bg-rose-500 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-600 dark:hover:text-white rounded-xl cursor-pointer whitespace-normal text-center leading-snug transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5 shrink-0" />
              <span>پاک کردن تمام یادداشت‌های این صفحه ({visiblePage})</span>
            </button>

            {renderShortcutSettingRow('eraser', true)}
          </div>
        </div>
      </div>

      <div className={dividerClass} />

      {/* 7. Sticky Note Tool */}
      <div className="relative shrink-0">
        <button
          type="button"
          aria-pressed={activeTool === 'sticky-note' ? true : undefined}
          onClick={onStickyNoteClick}
          onDoubleClick={onStickyNoteDoubleClick}
          className={getToolButtonClasses('sticky-note')}
          title={`ابزار یادداشت چسبان [${formatShortcutLabel(shortcuts.stickyNote)}] (دوبار کلیک برای تنظیمات)`}
        >
          <StickyNote className="w-4 h-4 shrink-0" />
          {!isVerticalCapsule && (
            <span
              className={
                activeTool === 'sticky-note'
                  ? 'inline whitespace-nowrap text-xs font-semibold'
                  : 'hidden xl:inline whitespace-nowrap text-xs'
              }
            >
              یادداشت
            </span>
          )}
        </button>

        <div className="ios-popover-anchor">
          <div
            className={`${popoverPanelClasses} ${
              isStickyNoteSettingsOpen
                ? 'ios-popover-bubble-open'
                : 'ios-popover-bubble-closed pointer-events-none invisible opacity-0'
            }`}
          >
            {renderPopoverHeader(
              <StickyNote className="w-3.5 h-3.5" />,
              'تنظیمات یادداشت چسبان',
              () => setIsStickyNoteSettingsOpen(false),
            )}
            <p className="text-[11px] text-neutral-600 dark:text-neutral-400 mb-3 leading-relaxed">
              با انتخاب این ابزار و کلیک روی هر نقطه از صفحات فایل، یک برگه یادداشت چسبان برای نکته‌برداری ایجاد می‌شود.
            </p>
            {renderShortcutSettingRow('stickyNote')}
          </div>
        </div>
      </div>

      {/* 8. Full-Screen Exit inside Capsule */}
      {isFocusMode && (
        <>
          <div className={dividerClass} />
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={onToggleFocusMode}
              className={`flex items-center justify-center rounded-full text-xs font-semibold text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:text-white dark:hover:bg-neutral-800 cursor-pointer shrink-0 ios-spring-tool ${
                isVerticalCapsule ? 'w-9 h-9 sm:w-10 sm:h-10 p-0' : 'gap-1.5 px-3 py-1.5'
              }`}
              title="خروج از حالت تمام صفحه (یا کلید Esc)"
            >
              <Minimize2 className="w-4 h-4 shrink-0" />
              {!isVerticalCapsule && <span className="text-[11px] font-bold whitespace-nowrap">خروج</span>}
            </button>
          </div>
        </>
      )}
    </div>
  );
};
