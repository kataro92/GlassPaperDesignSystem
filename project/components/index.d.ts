import type * as React from 'react';

/** Asset URL of an icon from the Icons group (`/_blob/<id>`), or any single-ink SVG URL. */
export type IconSrc = string;

export interface IconProps { src: IconSrc; size?: 'md' | 'sm' | 'xs'; /** Only when the icon stands alone and carries meaning. */ label?: string; className?: string; style?: React.CSSProperties }
export declare function Icon(props: IconProps): React.ReactElement;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = accent fill, once per view. glass = over scenes. outline = secondary. quiet = tertiary. danger = destructive. */
  variant?: 'primary' | 'glass' | 'outline' | 'quiet' | 'danger';
  /** md = 52px, sm = 44px for rows of three or more. */
  size?: 'md' | 'sm';
  icon?: IconSrc;
  loading?: boolean;
  block?: boolean;
}
export declare function Button(props: ButtonProps): React.ReactElement;

export interface GlassCardProps { strong?: boolean; title?: React.ReactNode; as?: 'section' | 'div' | 'article'; className?: string; style?: React.CSSProperties; 'aria-label'?: string; children?: React.ReactNode }
export declare function GlassCard(props: GlassCardProps): React.ReactElement;

export interface HintBubbleProps { /** Mascot image URL from the Mascot group; decorative. */ mascot?: string; action?: React.ReactNode; label?: string; className?: string; children: React.ReactNode }
export declare function HintBubble(props: HintBubbleProps): React.ReactElement;

export interface PaperGroupProps { title: React.ReactNode; summary?: React.ReactNode; defaultOpen?: boolean; /** The `down` icon URL. */ chevron?: IconSrc; className?: string; children?: React.ReactNode }
export declare function PaperGroup(props: PaperGroupProps): React.ReactElement;

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> { label: React.ReactNode; description?: React.ReactNode }
export declare function Switch(props: SwitchProps): React.ReactElement;

export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> { label: React.ReactNode; hint?: React.ReactNode; /** Replaces the hint and marks the field invalid. */ error?: string }
export declare function TextField(props: TextFieldProps): React.ReactElement;

export interface ChoiceCardProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> { label: React.ReactNode; description?: React.ReactNode; preview?: React.ReactNode; previewStyle?: React.CSSProperties }
export declare function ChoiceCard(props: ChoiceCardProps): React.ReactElement;

export interface GlyphTileProps { glyph: string; roman: string; name?: string; category?: 'consonant' | 'vowel' | 'final'; selected?: boolean; onClick?: () => void; className?: string }
export declare function GlyphTile(props: GlyphTileProps): React.ReactElement;

export interface DateTileProps { label: React.ReactNode; value: React.ReactNode; tone?: 'solar' | 'lunar'; corner?: 'tl' | 'tr' | 'bl' | 'br' | 'none'; /** serif for words such as a can-chi year name. */ valueFont?: 'display' | 'serif'; className?: string }
export declare function DateTile(props: DateTileProps): React.ReactElement;

export interface TagProps { tone?: 'neutral' | 'support' | 'care' | 'accent' | 'consonant' | 'vowel' | 'final'; className?: string; children?: React.ReactNode }
export declare function Tag(props: TagProps): React.ReactElement;

export interface TabBarItem { key: string; label: string; icon?: IconSrc; badge?: number | string }
export interface TabBarProps { items: TabBarItem[]; active?: string; onChange?: (key: string) => void; label?: string; className?: string }
export declare function TabBar(props: TabBarProps): React.ReactElement;

declare global {
  interface Window {
    GiayKinh: { Button: typeof Button; Icon: typeof Icon; GlassCard: typeof GlassCard; HintBubble: typeof HintBubble; PaperGroup: typeof PaperGroup; Switch: typeof Switch; TextField: typeof TextField; ChoiceCard: typeof ChoiceCard; GlyphTile: typeof GlyphTile; DateTile: typeof DateTile; Tag: typeof Tag; TabBar: typeof TabBar };
  }
}
