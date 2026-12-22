import * as i0 from '@angular/core';
import type { InputSignal, Signal } from '@angular/core';
import type { SafeHtml } from '@angular/platform-browser';
import type { GlazeOptions, GlazeIconData, GlazeIconName } from './index.js';
type O<K extends keyof GlazeOptions> = InputSignal<GlazeOptions[K] | undefined>;
export declare class GlazeTile {
  size: InputSignal<number>;
  hue: O<'hue'>;
  color: O<'color'>;
  ink: O<'ink'>;
  colors: O<'colors'>;
  radius: O<'radius'>;
  glyph: O<'glyph'>;
  gloss: O<'gloss'>;
  rim: O<'rim'>;
  rimStyle: O<'rimStyle'>;
  shadow: O<'shadow'>;
  stroke: O<'stroke'>;
  optical: O<'optical'>;
  finish: O<'finish'>;
  scheme: O<'scheme'>;
  cssVars: O<'cssVars'>;
  title: InputSignal<string | undefined>;
  protected html: Signal<SafeHtml>;
  static ɵfac: i0.ɵɵFactoryDeclaration<GlazeTile, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GlazeTile, "glaze-tile-ng", never, { "size": { "alias": "size"; "required": false; "isSignal": true; }; "hue": { "alias": "hue"; "required": false; "isSignal": true; }; "color": { "alias": "color"; "required": false; "isSignal": true; }; "ink": { "alias": "ink"; "required": false; "isSignal": true; }; "colors": { "alias": "colors"; "required": false; "isSignal": true; }; "radius": { "alias": "radius"; "required": false; "isSignal": true; }; "glyph": { "alias": "glyph"; "required": false; "isSignal": true; }; "gloss": { "alias": "gloss"; "required": false; "isSignal": true; }; "rim": { "alias": "rim"; "required": false; "isSignal": true; }; "rimStyle": { "alias": "rimStyle"; "required": false; "isSignal": true; }; "shadow": { "alias": "shadow"; "required": false; "isSignal": true; }; "stroke": { "alias": "stroke"; "required": false; "isSignal": true; }; "optical": { "alias": "optical"; "required": false; "isSignal": true; }; "finish": { "alias": "finish"; "required": false; "isSignal": true; }; "scheme": { "alias": "scheme"; "required": false; "isSignal": true; }; "cssVars": { "alias": "cssVars"; "required": false; "isSignal": true; }; "title": { "alias": "title"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GlazeCustomIconComponent extends GlazeTile {
  icon: InputSignal<GlazeIconData>;
  static ɵfac: i0.ɵɵFactoryDeclaration<GlazeCustomIconComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GlazeCustomIconComponent, "glaze-custom-icon-ng", never, { "icon": { "alias": "icon"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GlazeIconComponent extends GlazeTile {
  name: InputSignal<GlazeIconName>;
  static ɵfac: i0.ɵɵFactoryDeclaration<GlazeIconComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GlazeIconComponent, "glaze-icon-ng", never, { "name": { "alias": "name"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CodeIcon, "glaze-code-icon", never, {}, {}, never, never, true, never>;
}
export declare class TerminalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TerminalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TerminalIcon, "glaze-terminal-icon", never, {}, {}, never, never, true, never>;
}
export declare class GitBranchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitBranchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitBranchIcon, "glaze-git-branch-icon", never, {}, {}, never, never, true, never>;
}
export declare class GitPullRequestIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitPullRequestIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitPullRequestIcon, "glaze-git-pull-request-icon", never, {}, {}, never, never, true, never>;
}
export declare class GitCommitIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitCommitIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitCommitIcon, "glaze-git-commit-icon", never, {}, {}, never, never, true, never>;
}
export declare class BugIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BugIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BugIcon, "glaze-bug-icon", never, {}, {}, never, never, true, never>;
}
export declare class BracesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BracesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BracesIcon, "glaze-braces-icon", never, {}, {}, never, never, true, never>;
}
export declare class ApiIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ApiIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ApiIcon, "glaze-api-icon", never, {}, {}, never, never, true, never>;
}
export declare class WebhookIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WebhookIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WebhookIcon, "glaze-webhook-icon", never, {}, {}, never, never, true, never>;
}
export declare class PackageIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PackageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PackageIcon, "glaze-package-icon", never, {}, {}, never, never, true, never>;
}
export declare class PuzzleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PuzzleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PuzzleIcon, "glaze-puzzle-icon", never, {}, {}, never, never, true, never>;
}
export declare class FunctionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FunctionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FunctionIcon, "glaze-function-icon", never, {}, {}, never, never, true, never>;
}
export declare class CubeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CubeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CubeIcon, "glaze-cube-icon", never, {}, {}, never, never, true, never>;
}
export declare class StackIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StackIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StackIcon, "glaze-stack-icon", never, {}, {}, never, never, true, never>;
}
export declare class BinaryTreeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BinaryTreeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BinaryTreeIcon, "glaze-binary-tree-icon", never, {}, {}, never, never, true, never>;
}
export declare class SitemapIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SitemapIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SitemapIcon, "glaze-sitemap-icon", never, {}, {}, never, never, true, never>;
}
export declare class DatabaseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseIcon, "glaze-database-icon", never, {}, {}, never, never, true, never>;
}
export declare class ServerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ServerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ServerIcon, "glaze-server-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudIcon, "glaze-cloud-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudUploadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudUploadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudUploadIcon, "glaze-cloud-upload-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudDownloadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudDownloadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudDownloadIcon, "glaze-cloud-download-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudComputingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudComputingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudComputingIcon, "glaze-cloud-computing-icon", never, {}, {}, never, never, true, never>;
}
export declare class ContainerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ContainerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ContainerIcon, "glaze-container-icon", never, {}, {}, never, never, true, never>;
}
export declare class CpuIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CpuIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CpuIcon, "glaze-cpu-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlugIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlugIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlugIcon, "glaze-plug-icon", never, {}, {}, never, never, true, never>;
}
export declare class RefreshIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RefreshIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RefreshIcon, "glaze-refresh-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArchiveIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArchiveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArchiveIcon, "glaze-archive-icon", never, {}, {}, never, never, true, never>;
}
export declare class SparklesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SparklesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SparklesIcon, "glaze-sparkles-icon", never, {}, {}, never, never, true, never>;
}
export declare class WandIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WandIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WandIcon, "glaze-wand-icon", never, {}, {}, never, never, true, never>;
}
export declare class BrainIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BrainIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BrainIcon, "glaze-brain-icon", never, {}, {}, never, never, true, never>;
}
export declare class RobotIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RobotIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RobotIcon, "glaze-robot-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageChatbotIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageChatbotIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageChatbotIcon, "glaze-message-chatbot-icon", never, {}, {}, never, never, true, never>;
}
export declare class AtomIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AtomIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AtomIcon, "glaze-atom-icon", never, {}, {}, never, never, true, never>;
}
export declare class BulbIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BulbIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BulbIcon, "glaze-bulb-icon", never, {}, {}, never, never, true, never>;
}
export declare class BoltIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoltIcon, "glaze-bolt-icon", never, {}, {}, never, never, true, never>;
}
export declare class FlameIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FlameIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlameIcon, "glaze-flame-icon", never, {}, {}, never, never, true, never>;
}
export declare class RocketIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RocketIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RocketIcon, "glaze-rocket-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldCheckIcon, "glaze-shield-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldLockIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldLockIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldLockIcon, "glaze-shield-lock-icon", never, {}, {}, never, never, true, never>;
}
export declare class LockIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockIcon, "glaze-lock-icon", never, {}, {}, never, never, true, never>;
}
export declare class KeyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<KeyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KeyIcon, "glaze-key-icon", never, {}, {}, never, never, true, never>;
}
export declare class FingerprintIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FingerprintIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FingerprintIcon, "glaze-fingerprint-icon", never, {}, {}, never, never, true, never>;
}
export declare class FaceIdIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FaceIdIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FaceIdIcon, "glaze-face-id-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeIcon, "glaze-eye-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeOffIcon, "glaze-eye-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserShieldIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserShieldIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserShieldIcon, "glaze-user-shield-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailIcon, "glaze-mail-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailOpenedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailOpenedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailOpenedIcon, "glaze-mail-opened-icon", never, {}, {}, never, never, true, never>;
}
export declare class SendIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SendIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SendIcon, "glaze-send-icon", never, {}, {}, never, never, true, never>;
}
export declare class InboxIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<InboxIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InboxIcon, "glaze-inbox-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageIcon, "glaze-message-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageCircleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageCircleIcon, "glaze-message-circle-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessagesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessagesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessagesIcon, "glaze-messages-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhoneIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhoneIcon, "glaze-phone-icon", never, {}, {}, never, never, true, never>;
}
export declare class VideoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VideoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VideoIcon, "glaze-video-icon", never, {}, {}, never, never, true, never>;
}
export declare class MicrophoneIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MicrophoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MicrophoneIcon, "glaze-microphone-icon", never, {}, {}, never, never, true, never>;
}
export declare class AtIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AtIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AtIcon, "glaze-at-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShareIcon, "glaze-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellIcon, "glaze-bell-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellRingingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellRingingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellRingingIcon, "glaze-bell-ringing-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlarmIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlarmIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlarmIcon, "glaze-alarm-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClockIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockIcon, "glaze-clock-icon", never, {}, {}, never, never, true, never>;
}
export declare class HourglassIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HourglassIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HourglassIcon, "glaze-hourglass-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarIcon, "glaze-calendar-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarEventIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarEventIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarEventIcon, "glaze-calendar-event-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlertTriangleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlertTriangleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlertTriangleIcon, "glaze-alert-triangle-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlertCircleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlertCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlertCircleIcon, "glaze-alert-circle-icon", never, {}, {}, never, never, true, never>;
}
export declare class InfoCircleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<InfoCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InfoCircleIcon, "glaze-info-circle-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleCheckIcon, "glaze-circle-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleXIcon, "glaze-circle-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class HelpCircleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HelpCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HelpCircleIcon, "glaze-help-circle-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartPieIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartPieIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartPieIcon, "glaze-chart-pie-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartBarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartBarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartBarIcon, "glaze-chart-bar-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartLineIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartLineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartLineIcon, "glaze-chart-line-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartDonutIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartDonutIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartDonutIcon, "glaze-chart-donut-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartAreaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartAreaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartAreaIcon, "glaze-chart-area-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartCandleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartCandleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartCandleIcon, "glaze-chart-candle-icon", never, {}, {}, never, never, true, never>;
}
export declare class TrendingUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrendingUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrendingUpIcon, "glaze-trending-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class TrendingDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrendingDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrendingDownIcon, "glaze-trending-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class GaugeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GaugeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GaugeIcon, "glaze-gauge-icon", never, {}, {}, never, never, true, never>;
}
export declare class DashboardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DashboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DashboardIcon, "glaze-dashboard-icon", never, {}, {}, never, never, true, never>;
}
export declare class TargetIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TargetIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TargetIcon, "glaze-target-icon", never, {}, {}, never, never, true, never>;
}
export declare class PresentationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PresentationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PresentationIcon, "glaze-presentation-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoIcon, "glaze-photo-icon", never, {}, {}, never, never, true, never>;
}
export declare class CameraIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CameraIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CameraIcon, "glaze-camera-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlayerPlayIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerPlayIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerPlayIcon, "glaze-player-play-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlayerPauseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerPauseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerPauseIcon, "glaze-player-pause-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlayerSkipForwardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerSkipForwardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerSkipForwardIcon, "glaze-player-skip-forward-icon", never, {}, {}, never, never, true, never>;
}
export declare class MusicIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MusicIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MusicIcon, "glaze-music-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeadphonesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeadphonesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeadphonesIcon, "glaze-headphones-icon", never, {}, {}, never, never, true, never>;
}
export declare class VolumeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VolumeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VolumeIcon, "glaze-volume-icon", never, {}, {}, never, never, true, never>;
}
export declare class WaveformIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WaveformIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WaveformIcon, "glaze-waveform-icon", never, {}, {}, never, never, true, never>;
}
export declare class MovieIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MovieIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MovieIcon, "glaze-movie-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceGamepadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceGamepadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceGamepadIcon, "glaze-device-gamepad-icon", never, {}, {}, never, never, true, never>;
}
export declare class DiscIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DiscIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DiscIcon, "glaze-disc-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileIcon, "glaze-file-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTextIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTextIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTextIcon, "glaze-file-text-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileCodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileCodeIcon, "glaze-file-code-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileCheckIcon, "glaze-file-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileAnalyticsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileAnalyticsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileAnalyticsIcon, "glaze-file-analytics-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileInvoiceIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileInvoiceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileInvoiceIcon, "glaze-file-invoice-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderIcon, "glaze-folder-icon", never, {}, {}, never, never, true, never>;
}
export declare class FoldersIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FoldersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FoldersIcon, "glaze-folders-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClipboardCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClipboardCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClipboardCheckIcon, "glaze-clipboard-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class BookIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookIcon, "glaze-book-icon", never, {}, {}, never, never, true, never>;
}
export declare class BookmarkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookmarkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookmarkIcon, "glaze-bookmark-icon", never, {}, {}, never, never, true, never>;
}
export declare class CopyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CopyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CopyIcon, "glaze-copy-icon", never, {}, {}, never, never, true, never>;
}
export declare class TrashIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrashIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrashIcon, "glaze-trash-icon", never, {}, {}, never, never, true, never>;
}
export declare class PaletteIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PaletteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PaletteIcon, "glaze-palette-icon", never, {}, {}, never, never, true, never>;
}
export declare class BrushIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BrushIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BrushIcon, "glaze-brush-icon", never, {}, {}, never, never, true, never>;
}
export declare class PencilIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PencilIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PencilIcon, "glaze-pencil-icon", never, {}, {}, never, never, true, never>;
}
export declare class BallpenIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallpenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallpenIcon, "glaze-ballpen-icon", never, {}, {}, never, never, true, never>;
}
export declare class CropIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CropIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CropIcon, "glaze-crop-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArtboardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArtboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArtboardIcon, "glaze-artboard-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutGridIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutGridIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutGridIcon, "glaze-layout-grid-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutDashboardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutDashboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutDashboardIcon, "glaze-layout-dashboard-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutSidebarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutSidebarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutSidebarIcon, "glaze-layout-sidebar-icon", never, {}, {}, never, never, true, never>;
}
export declare class ColorSwatchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ColorSwatchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ColorSwatchIcon, "glaze-color-swatch-icon", never, {}, {}, never, never, true, never>;
}
export declare class VectorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VectorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VectorIcon, "glaze-vector-icon", never, {}, {}, never, never, true, never>;
}
export declare class TypographyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TypographyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TypographyIcon, "glaze-typography-icon", never, {}, {}, never, never, true, never>;
}
export declare class FocusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FocusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FocusIcon, "glaze-focus-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeIcon, "glaze-home-icon", never, {}, {}, never, never, true, never>;
}
export declare class SearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SearchIcon, "glaze-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class CompassIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CompassIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CompassIcon, "glaze-compass-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapIcon, "glaze-map-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapPinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinIcon, "glaze-map-pin-icon", never, {}, {}, never, never, true, never>;
}
export declare class NavigationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<NavigationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NavigationIcon, "glaze-navigation-icon", never, {}, {}, never, never, true, never>;
}
export declare class WorldIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldIcon, "glaze-world-icon", never, {}, {}, never, never, true, never>;
}
export declare class LinkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LinkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LinkIcon, "glaze-link-icon", never, {}, {}, never, never, true, never>;
}
export declare class ExternalLinkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ExternalLinkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ExternalLinkIcon, "glaze-external-link-icon", never, {}, {}, never, never, true, never>;
}
export declare class UploadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UploadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UploadIcon, "glaze-upload-icon", never, {}, {}, never, never, true, never>;
}
export declare class DownloadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DownloadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DownloadIcon, "glaze-download-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowUpRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowUpRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowUpRightIcon, "glaze-arrow-up-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class MaximizeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MaximizeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MaximizeIcon, "glaze-maximize-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowsDiagonalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsDiagonalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsDiagonalIcon, "glaze-arrows-diagonal-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsIcon, "glaze-settings-icon", never, {}, {}, never, never, true, never>;
}
export declare class AdjustmentsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AdjustmentsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AdjustmentsIcon, "glaze-adjustments-icon", never, {}, {}, never, never, true, never>;
}
export declare class FilterIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilterIcon, "glaze-filter-icon", never, {}, {}, never, never, true, never>;
}
export declare class ToggleRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ToggleRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ToggleRightIcon, "glaze-toggle-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class AppsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AppsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AppsIcon, "glaze-apps-icon", never, {}, {}, never, never, true, never>;
}
export declare class MenuIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MenuIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MenuIcon, "glaze-menu-icon", never, {}, {}, never, never, true, never>;
}
export declare class DotsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DotsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DotsIcon, "glaze-dots-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlusIcon, "glaze-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class CheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CheckIcon, "glaze-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class XIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<XIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<XIcon, "glaze-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class CirclePlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CirclePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CirclePlusIcon, "glaze-circle-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class TagIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TagIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TagIcon, "glaze-tag-icon", never, {}, {}, never, never, true, never>;
}
export declare class StarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StarIcon, "glaze-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartIcon, "glaze-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class ThumbUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ThumbUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ThumbUpIcon, "glaze-thumb-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class PinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PinIcon, "glaze-pin-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingCartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingCartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingCartIcon, "glaze-shopping-cart-icon", never, {}, {}, never, never, true, never>;
}
export declare class BasketIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BasketIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BasketIcon, "glaze-basket-icon", never, {}, {}, never, never, true, never>;
}
export declare class CreditCardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CreditCardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CreditCardIcon, "glaze-credit-card-icon", never, {}, {}, never, never, true, never>;
}
export declare class WalletIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WalletIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WalletIcon, "glaze-wallet-icon", never, {}, {}, never, never, true, never>;
}
export declare class CashIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CashIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CashIcon, "glaze-cash-icon", never, {}, {}, never, never, true, never>;
}
export declare class CoinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoinIcon, "glaze-coin-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReceiptIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReceiptIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReceiptIcon, "glaze-receipt-icon", never, {}, {}, never, never, true, never>;
}
export declare class GiftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GiftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GiftIcon, "glaze-gift-icon", never, {}, {}, never, never, true, never>;
}
export declare class DiscountIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DiscountIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DiscountIcon, "glaze-discount-icon", never, {}, {}, never, never, true, never>;
}
export declare class TruckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TruckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TruckIcon, "glaze-truck-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingStoreIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingStoreIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingStoreIcon, "glaze-building-store-icon", never, {}, {}, never, never, true, never>;
}
export declare class TrophyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrophyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrophyIcon, "glaze-trophy-icon", never, {}, {}, never, never, true, never>;
}
export declare class AwardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AwardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AwardIcon, "glaze-award-icon", never, {}, {}, never, never, true, never>;
}
export declare class SunIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunIcon, "glaze-sun-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoonIcon, "glaze-moon-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudRainIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudRainIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudRainIcon, "glaze-cloud-rain-icon", never, {}, {}, never, never, true, never>;
}
export declare class DropletIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DropletIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DropletIcon, "glaze-droplet-icon", never, {}, {}, never, never, true, never>;
}
export declare class LeafIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LeafIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LeafIcon, "glaze-leaf-icon", never, {}, {}, never, never, true, never>;
}
export declare class SeedlingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SeedlingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SeedlingIcon, "glaze-seedling-icon", never, {}, {}, never, never, true, never>;
}
export declare class FlowerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FlowerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlowerIcon, "glaze-flower-icon", never, {}, {}, never, never, true, never>;
}
export declare class MountainIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MountainIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MountainIcon, "glaze-mountain-icon", never, {}, {}, never, never, true, never>;
}
export declare class WindIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WindIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WindIcon, "glaze-wind-icon", never, {}, {}, never, never, true, never>;
}
export declare class SnowflakeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SnowflakeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SnowflakeIcon, "glaze-snowflake-icon", never, {}, {}, never, never, true, never>;
}
export declare class PawIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PawIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PawIcon, "glaze-paw-icon", never, {}, {}, never, never, true, never>;
}
export declare class ButterflyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ButterflyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ButterflyIcon, "glaze-butterfly-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserIcon, "glaze-user-icon", never, {}, {}, never, never, true, never>;
}
export declare class UsersIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UsersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UsersIcon, "glaze-users-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserPlusIcon, "glaze-user-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserCircleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserCircleIcon, "glaze-user-circle-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodSmileIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodSmileIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodSmileIcon, "glaze-mood-smile-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodHappyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodHappyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodHappyIcon, "glaze-mood-happy-icon", never, {}, {}, never, never, true, never>;
}
export declare class ConfettiIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ConfettiIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ConfettiIcon, "glaze-confetti-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceDesktopIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceDesktopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceDesktopIcon, "glaze-device-desktop-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceLaptopIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceLaptopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceLaptopIcon, "glaze-device-laptop-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceMobileIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceMobileIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceMobileIcon, "glaze-device-mobile-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceTabletIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceTabletIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceTabletIcon, "glaze-device-tablet-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceWatchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceWatchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceWatchIcon, "glaze-device-watch-icon", never, {}, {}, never, never, true, never>;
}
export declare class KeyboardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<KeyboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KeyboardIcon, "glaze-keyboard-icon", never, {}, {}, never, never, true, never>;
}
export declare class MouseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MouseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MouseIcon, "glaze-mouse-icon", never, {}, {}, never, never, true, never>;
}
export declare class BatteryIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BatteryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BatteryIcon, "glaze-battery-icon", never, {}, {}, never, never, true, never>;
}
export declare class WifiIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WifiIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WifiIcon, "glaze-wifi-icon", never, {}, {}, never, never, true, never>;
}
export declare class BluetoothIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BluetoothIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BluetoothIcon, "glaze-bluetooth-icon", never, {}, {}, never, never, true, never>;
}
export declare class PrinterIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PrinterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PrinterIcon, "glaze-printer-icon", never, {}, {}, never, never, true, never>;
}
export declare class CoffeeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoffeeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoffeeIcon, "glaze-coffee-icon", never, {}, {}, never, never, true, never>;
}
export declare class UmbrellaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UmbrellaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UmbrellaIcon, "glaze-umbrella-icon", never, {}, {}, never, never, true, never>;
}
export declare class CookieIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CookieIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CookieIcon, "glaze-cookie-icon", never, {}, {}, never, never, true, never>;
}
export declare class PizzaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PizzaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PizzaIcon, "glaze-pizza-icon", never, {}, {}, never, never, true, never>;
}
export declare class BikeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BikeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BikeIcon, "glaze-bike-icon", never, {}, {}, never, never, true, never>;
}
export declare class CarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CarIcon, "glaze-car-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlaneIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlaneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlaneIcon, "glaze-plane-icon", never, {}, {}, never, never, true, never>;
}
export declare class BedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BedIcon, "glaze-bed-icon", never, {}, {}, never, never, true, never>;
}
export declare class SofaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SofaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SofaIcon, "glaze-sofa-icon", never, {}, {}, never, never, true, never>;
}
export declare class ScissorsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScissorsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScissorsIcon, "glaze-scissors-icon", never, {}, {}, never, never, true, never>;
}
export declare class PaperclipIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PaperclipIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PaperclipIcon, "glaze-paperclip-icon", never, {}, {}, never, never, true, never>;
}
export declare class BriefcaseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BriefcaseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BriefcaseIcon, "glaze-briefcase-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalculatorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalculatorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalculatorIcon, "glaze-calculator-icon", never, {}, {}, never, never, true, never>;
}
export declare class FlaskIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FlaskIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlaskIcon, "glaze-flask-icon", never, {}, {}, never, never, true, never>;
}
export declare class TicketIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TicketIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TicketIcon, "glaze-ticket-icon", never, {}, {}, never, never, true, never>;
}
export declare class FlagIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FlagIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlagIcon, "glaze-flag-icon", never, {}, {}, never, never, true, never>;
}
export declare class CampfireIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CampfireIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CampfireIcon, "glaze-campfire-icon", never, {}, {}, never, never, true, never>;
}
export declare class AppleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AppleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AppleIcon, "glaze-apple-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShirtIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShirtIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShirtIcon, "glaze-shirt-icon", never, {}, {}, never, never, true, never>;
}
export declare class PillIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PillIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PillIcon, "glaze-pill-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserCogIcon, "glaze-user-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class AdjustmentsHorizontalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AdjustmentsHorizontalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AdjustmentsHorizontalIcon, "glaze-adjustments-horizontal-icon", never, {}, {}, never, never, true, never>;
}
export declare class ToggleLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ToggleLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ToggleLeftIcon, "glaze-toggle-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class SunMoonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunMoonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunMoonIcon, "glaze-sun-moon-icon", never, {}, {}, never, never, true, never>;
}
export declare class LanguageIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LanguageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LanguageIcon, "glaze-language-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellCogIcon, "glaze-bell-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellOffIcon, "glaze-bell-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class LockCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockCogIcon, "glaze-lock-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldCogIcon, "glaze-shield-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldHalfIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldHalfIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldHalfIcon, "glaze-shield-half-icon", never, {}, {}, never, never, true, never>;
}
export declare class DatabaseCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseCogIcon, "glaze-database-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceDesktopCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceDesktopCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceDesktopCogIcon, "glaze-device-desktop-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class BrightnessIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BrightnessIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BrightnessIcon, "glaze-brightness-icon", never, {}, {}, never, never, true, never>;
}
export declare class BrightnessUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BrightnessUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BrightnessUpIcon, "glaze-brightness-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class BrightnessDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BrightnessDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BrightnessDownIcon, "glaze-brightness-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlugConnectedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlugConnectedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlugConnectedIcon, "glaze-plug-connected-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingIcon, "glaze-building-icon", never, {}, {}, never, never, true, never>;
}
export declare class WorldCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldCogIcon, "glaze-world-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClockCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockCogIcon, "glaze-clock-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarCogIcon, "glaze-calendar-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailCogIcon, "glaze-mail-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageCogIcon, "glaze-message-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileSettingsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileSettingsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileSettingsIcon, "glaze-file-settings-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudCogIcon, "glaze-cloud-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class ServerCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ServerCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ServerCogIcon, "glaze-server-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class ToolIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ToolIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ToolIcon, "glaze-tool-icon", never, {}, {}, never, never, true, never>;
}
export declare class ToolsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ToolsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ToolsIcon, "glaze-tools-icon", never, {}, {}, never, never, true, never>;
}
export declare class HistoryIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HistoryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HistoryIcon, "glaze-history-icon", never, {}, {}, never, never, true, never>;
}
export declare class DatabaseExportIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseExportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseExportIcon, "glaze-database-export-icon", never, {}, {}, never, never, true, never>;
}
export declare class DatabaseImportIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseImportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseImportIcon, "glaze-database-import-icon", never, {}, {}, never, never, true, never>;
}
export declare class RestoreIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RestoreIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RestoreIcon, "glaze-restore-icon", never, {}, {}, never, never, true, never>;
}
export declare class PowerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PowerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PowerIcon, "glaze-power-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeCogIcon, "glaze-eye-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class IncognitoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<IncognitoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IncognitoIcon, "glaze-incognito-icon", never, {}, {}, never, never, true, never>;
}
export declare class FilterCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilterCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilterCogIcon, "glaze-filter-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class NotificationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<NotificationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NotificationIcon, "glaze-notification-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceMobileVibrationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceMobileVibrationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceMobileVibrationIcon, "glaze-device-mobile-vibration-icon", never, {}, {}, never, never, true, never>;
}
export declare class CommandIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CommandIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CommandIcon, "glaze-command-icon", never, {}, {}, never, never, true, never>;
}
export declare class WifiOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WifiOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WifiOffIcon, "glaze-wifi-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class BluetoothOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BluetoothOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BluetoothOffIcon, "glaze-bluetooth-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapPinOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinOffIcon, "glaze-map-pin-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class UsersGroupIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UsersGroupIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UsersGroupIcon, "glaze-users-group-icon", never, {}, {}, never, never, true, never>;
}
export declare class ApiAppIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ApiAppIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ApiAppIcon, "glaze-api-app-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReceiptTaxIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReceiptTaxIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReceiptTaxIcon, "glaze-receipt-tax-icon", never, {}, {}, never, never, true, never>;
}
export declare class SignInIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SignInIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SignInIcon, "glaze-sign-in-icon", never, {}, {}, never, never, true, never>;
}
export declare class SignOutIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SignOutIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SignOutIcon, "glaze-sign-out-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserCheckIcon, "glaze-user-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserXIcon, "glaze-user-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserMinusIcon, "glaze-user-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserEditIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserEditIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserEditIcon, "glaze-user-edit-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserQuestionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserQuestionIcon, "glaze-user-question-icon", never, {}, {}, never, never, true, never>;
}
export declare class UsersPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UsersPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UsersPlusIcon, "glaze-users-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class IdIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<IdIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IdIcon, "glaze-id-icon", never, {}, {}, never, never, true, never>;
}
export declare class IdBadgeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<IdBadgeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IdBadgeIcon, "glaze-id-badge-icon", never, {}, {}, never, never, true, never>;
}
export declare class LockOpenIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockOpenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockOpenIcon, "glaze-lock-open-icon", never, {}, {}, never, never, true, never>;
}
export declare class LockPasswordIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockPasswordIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockPasswordIcon, "glaze-lock-password-icon", never, {}, {}, never, never, true, never>;
}
export declare class LockAccessIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockAccessIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockAccessIcon, "glaze-lock-access-icon", never, {}, {}, never, never, true, never>;
}
export declare class ForgotPasswordIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ForgotPasswordIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ForgotPasswordIcon, "glaze-forgot-password-icon", never, {}, {}, never, never, true, never>;
}
export declare class PasswordIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PasswordIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PasswordIcon, "glaze-password-icon", never, {}, {}, never, never, true, never>;
}
export declare class TwoFactorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TwoFactorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TwoFactorIcon, "glaze-two-factor-icon", never, {}, {}, never, never, true, never>;
}
export declare class SmsCodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SmsCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SmsCodeIcon, "glaze-sms-code-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailCheckIcon, "glaze-mail-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class MagicLinkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MagicLinkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MagicLinkIcon, "glaze-magic-link-icon", never, {}, {}, never, never, true, never>;
}
export declare class QrcodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<QrcodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<QrcodeIcon, "glaze-qrcode-icon", never, {}, {}, never, never, true, never>;
}
export declare class ScanIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScanIcon, "glaze-scan-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserScanIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserScanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserScanIcon, "glaze-user-scan-icon", never, {}, {}, never, never, true, never>;
}
export declare class FingerprintScanIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FingerprintScanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FingerprintScanIcon, "glaze-fingerprint-scan-icon", never, {}, {}, never, never, true, never>;
}
export declare class VerifiedBadgeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VerifiedBadgeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VerifiedBadgeIcon, "glaze-verified-badge-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldXIcon, "glaze-shield-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class DevicesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DevicesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DevicesIcon, "glaze-devices-icon", never, {}, {}, never, never, true, never>;
}
export declare class BanIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BanIcon, "glaze-ban-icon", never, {}, {}, never, never, true, never>;
}
export declare class DoorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DoorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DoorIcon, "glaze-door-icon", never, {}, {}, never, never, true, never>;
}
export declare class DoorExitIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DoorExitIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DoorExitIcon, "glaze-door-exit-icon", never, {}, {}, never, never, true, never>;
}
export declare class KeyOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<KeyOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KeyOffIcon, "glaze-key-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingBagIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingBagIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingBagIcon, "glaze-shopping-bag-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingCartPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingCartPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingCartPlusIcon, "glaze-shopping-cart-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingCartCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingCartCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingCartCheckIcon, "glaze-shopping-cart-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingCartXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingCartXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingCartXIcon, "glaze-shopping-cart-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingCartOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingCartOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingCartOffIcon, "glaze-shopping-cart-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class TagsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TagsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TagsIcon, "glaze-tags-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReceiptRefundIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReceiptRefundIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReceiptRefundIcon, "glaze-receipt-refund-icon", never, {}, {}, never, never, true, never>;
}
export declare class GiftCardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GiftCardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GiftCardIcon, "glaze-gift-card-icon", never, {}, {}, never, never, true, never>;
}
export declare class TruckDeliveryIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TruckDeliveryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TruckDeliveryIcon, "glaze-truck-delivery-icon", never, {}, {}, never, never, true, never>;
}
export declare class TruckReturnIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TruckReturnIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TruckReturnIcon, "glaze-truck-return-icon", never, {}, {}, never, never, true, never>;
}
export declare class PackageExportIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PackageExportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PackageExportIcon, "glaze-package-export-icon", never, {}, {}, never, never, true, never>;
}
export declare class PackageImportIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PackageImportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PackageImportIcon, "glaze-package-import-icon", never, {}, {}, never, never, true, never>;
}
export declare class BarcodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BarcodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BarcodeIcon, "glaze-barcode-icon", never, {}, {}, never, never, true, never>;
}
export declare class SortDescendingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SortDescendingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SortDescendingIcon, "glaze-sort-descending-icon", never, {}, {}, never, never, true, never>;
}
export declare class RosetteIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RosetteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RosetteIcon, "glaze-rosette-icon", never, {}, {}, never, never, true, never>;
}
export declare class BoxIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoxIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoxIcon, "glaze-box-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingWarehouseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingWarehouseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingWarehouseIcon, "glaze-building-warehouse-icon", never, {}, {}, never, never, true, never>;
}
export declare class PercentageIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PercentageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PercentageIcon, "glaze-percentage-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyDollarIcon, "glaze-currency-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyEuroIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyEuroIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyEuroIcon, "glaze-currency-euro-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyPoundIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyPoundIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyPoundIcon, "glaze-currency-pound-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyYenIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyYenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyYenIcon, "glaze-currency-yen-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyRupeeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyRupeeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyRupeeIcon, "glaze-currency-rupee-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingBagCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingBagCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingBagCheckIcon, "glaze-shopping-bag-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class TicketOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TicketOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TicketOffIcon, "glaze-ticket-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class CartArrowDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CartArrowDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CartArrowDownIcon, "glaze-cart-arrow-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClipboardListIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClipboardListIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClipboardListIcon, "glaze-clipboard-list-icon", never, {}, {}, never, never, true, never>;
}
export declare class ScaleOutlineIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScaleOutlineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScaleOutlineIcon, "glaze-scale-outline-icon", never, {}, {}, never, never, true, never>;
}
export declare class CouponIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CouponIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CouponIcon, "glaze-coupon-icon", never, {}, {}, never, never, true, never>;
}
export declare class PaperBagIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PaperBagIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PaperBagIcon, "glaze-paper-bag-icon", never, {}, {}, never, never, true, never>;
}
export declare class BikeDeliveryIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BikeDeliveryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BikeDeliveryIcon, "glaze-bike-delivery-icon", never, {}, {}, never, never, true, never>;
}
export declare class StarHalfIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StarHalfIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StarHalfIcon, "glaze-star-half-icon", never, {}, {}, never, never, true, never>;
}
export declare class StarsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StarsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StarsIcon, "glaze-stars-icon", never, {}, {}, never, never, true, never>;
}
export declare class ThumbDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ThumbDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ThumbDownIcon, "glaze-thumb-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeartPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartPlusIcon, "glaze-heart-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class BasketCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BasketCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BasketCheckIcon, "glaze-basket-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class ScanEyeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScanEyeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScanEyeIcon, "glaze-scan-eye-icon", never, {}, {}, never, never, true, never>;
}
export declare class CubeSendIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CubeSendIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CubeSendIcon, "glaze-cube-send-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarDollarIcon, "glaze-calendar-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class CrownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CrownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CrownIcon, "glaze-crown-icon", never, {}, {}, never, never, true, never>;
}
export declare class DiamondIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DiamondIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DiamondIcon, "glaze-diamond-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingBankIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingBankIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingBankIcon, "glaze-building-bank-icon", never, {}, {}, never, never, true, never>;
}
export declare class PigMoneyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PigMoneyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PigMoneyIcon, "glaze-pig-money-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReportMoneyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReportMoneyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReportMoneyIcon, "glaze-report-money-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoneybagIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoneybagIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoneybagIcon, "glaze-moneybag-icon", never, {}, {}, never, never, true, never>;
}
export declare class CashBanknoteIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CashBanknoteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CashBanknoteIcon, "glaze-cash-banknote-icon", never, {}, {}, never, never, true, never>;
}
export declare class CoinsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoinsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoinsIcon, "glaze-coins-icon", never, {}, {}, never, never, true, never>;
}
export declare class TransferIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TransferIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TransferIcon, "glaze-transfer-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowsExchangeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsExchangeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsExchangeIcon, "glaze-arrows-exchange-icon", never, {}, {}, never, never, true, never>;
}
export declare class BusinessplanIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BusinessplanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BusinessplanIcon, "glaze-businessplan-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartArrowsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartArrowsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartArrowsIcon, "glaze-chart-arrows-icon", never, {}, {}, never, never, true, never>;
}
export declare class SafeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SafeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SafeIcon, "glaze-safe-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyBitcoinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyBitcoinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyBitcoinIcon, "glaze-currency-bitcoin-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyEthereumIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyEthereumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyEthereumIcon, "glaze-currency-ethereum-icon", never, {}, {}, never, never, true, never>;
}
export declare class CashRegisterIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CashRegisterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CashRegisterIcon, "glaze-cash-register-icon", never, {}, {}, never, never, true, never>;
}
export declare class CreditCardPayIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CreditCardPayIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CreditCardPayIcon, "glaze-credit-card-pay-icon", never, {}, {}, never, never, true, never>;
}
export declare class CreditCardRefundIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CreditCardRefundIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CreditCardRefundIcon, "glaze-credit-card-refund-icon", never, {}, {}, never, never, true, never>;
}
export declare class Receipt2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Receipt2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Receipt2Icon, "glaze-receipt-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class InvoiceDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<InvoiceDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InvoiceDollarIcon, "glaze-invoice-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class WalletOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WalletOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WalletOffIcon, "glaze-wallet-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartPie2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartPie2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartPie2Icon, "glaze-chart-pie-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class ScaleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScaleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScaleIcon, "glaze-scale-icon", never, {}, {}, never, never, true, never>;
}
export declare class CashOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CashOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CashOffIcon, "glaze-cash-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class MobilePayIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MobilePayIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MobilePayIcon, "glaze-mobile-pay-icon", never, {}, {}, never, never, true, never>;
}
export declare class ContractIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ContractIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ContractIcon, "glaze-contract-icon", never, {}, {}, never, never, true, never>;
}
export declare class PennantIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PennantIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PennantIcon, "glaze-pennant-icon", never, {}, {}, never, never, true, never>;
}
export declare class AuditIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AuditIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AuditIcon, "glaze-audit-icon", never, {}, {}, never, never, true, never>;
}
export declare class CashMoveIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CashMoveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CashMoveIcon, "glaze-cash-move-icon", never, {}, {}, never, never, true, never>;
}
export declare class CashPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CashPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CashPlusIcon, "glaze-cash-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class CashMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CashMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CashMinusIcon, "glaze-cash-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class BitcoinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BitcoinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BitcoinIcon, "glaze-bitcoin-icon", never, {}, {}, never, never, true, never>;
}
export declare class CoinEuroIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoinEuroIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoinEuroIcon, "glaze-coin-euro-icon", never, {}, {}, never, never, true, never>;
}
export declare class CoinPoundIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoinPoundIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoinPoundIcon, "glaze-coin-pound-icon", never, {}, {}, never, never, true, never>;
}
export declare class CoinYenIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoinYenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoinYenIcon, "glaze-coin-yen-icon", never, {}, {}, never, never, true, never>;
}
export declare class CoinRupeeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoinRupeeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoinRupeeIcon, "glaze-coin-rupee-icon", never, {}, {}, never, never, true, never>;
}
export declare class ContactlessIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ContactlessIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ContactlessIcon, "glaze-contactless-icon", never, {}, {}, never, never, true, never>;
}
export declare class PackagesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PackagesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PackagesIcon, "glaze-packages-icon", never, {}, {}, never, never, true, never>;
}
export declare class HashIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HashIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HashIcon, "glaze-hash-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChecksIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChecksIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChecksIcon, "glaze-checks-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageReplyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageReplyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageReplyIcon, "glaze-message-reply-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageForwardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageForwardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageForwardIcon, "glaze-message-forward-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessagePlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessagePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessagePlusIcon, "glaze-message-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageOffIcon, "glaze-message-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageDotsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageDotsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageDotsIcon, "glaze-message-dots-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageQuestionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageQuestionIcon, "glaze-message-question-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageHeartIcon, "glaze-message-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageReportIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageReportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageReportIcon, "glaze-message-report-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodPlusIcon, "glaze-mood-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodHeartIcon, "glaze-mood-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class StickerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StickerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StickerIcon, "glaze-sticker-icon", never, {}, {}, never, never, true, never>;
}
export declare class GifIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GifIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GifIcon, "glaze-gif-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeadsetIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeadsetIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeadsetIcon, "glaze-headset-icon", never, {}, {}, never, never, true, never>;
}
export declare class RepeatIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RepeatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RepeatIcon, "glaze-repeat-icon", never, {}, {}, never, never, true, never>;
}
export declare class LiveIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LiveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LiveIcon, "glaze-live-icon", never, {}, {}, never, never, true, never>;
}
export declare class BroadcastIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BroadcastIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BroadcastIcon, "glaze-broadcast-icon", never, {}, {}, never, never, true, never>;
}
export declare class RssIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RssIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RssIcon, "glaze-rss-icon", never, {}, {}, never, never, true, never>;
}
export declare class NewsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<NewsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NewsIcon, "glaze-news-icon", never, {}, {}, never, never, true, never>;
}
export declare class SpeakerphoneIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SpeakerphoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SpeakerphoneIcon, "glaze-speakerphone-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailForwardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailForwardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailForwardIcon, "glaze-mail-forward-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailPlusIcon, "glaze-mail-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhoneCallIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhoneCallIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhoneCallIcon, "glaze-phone-call-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhoneOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhoneOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhoneOffIcon, "glaze-phone-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhoneIncomingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhoneIncomingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhoneIncomingIcon, "glaze-phone-incoming-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhoneOutgoingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhoneOutgoingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhoneOutgoingIcon, "glaze-phone-outgoing-icon", never, {}, {}, never, never, true, never>;
}
export declare class VideoOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VideoOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VideoOffIcon, "glaze-video-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class MicrophoneOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MicrophoneOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MicrophoneOffIcon, "glaze-microphone-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class AddressBookIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AddressBookIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AddressBookIcon, "glaze-address-book-icon", never, {}, {}, never, never, true, never>;
}
export declare class ContactsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ContactsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ContactsIcon, "glaze-contacts-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserHeartIcon, "glaze-user-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserStarIcon, "glaze-user-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class UsersMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UsersMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UsersMinusIcon, "glaze-users-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodSadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodSadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodSadIcon, "glaze-mood-sad-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodCryIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodCryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodCryIcon, "glaze-mood-cry-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodAngryIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodAngryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodAngryIcon, "glaze-mood-angry-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodWinkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodWinkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodWinkIcon, "glaze-mood-wink-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodSurprisedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodSurprisedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodSurprisedIcon, "glaze-mood-surprised-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodEmptyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodEmptyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodEmptyIcon, "glaze-mood-empty-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodNeutralIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodNeutralIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodNeutralIcon, "glaze-mood-neutral-icon", never, {}, {}, never, never, true, never>;
}
export declare class HandWaveIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HandWaveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HandWaveIcon, "glaze-hand-wave-icon", never, {}, {}, never, never, true, never>;
}
export declare class HandStopIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HandStopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HandStopIcon, "glaze-hand-stop-icon", never, {}, {}, never, never, true, never>;
}
export declare class HandClickIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HandClickIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HandClickIcon, "glaze-hand-click-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlertOctagonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlertOctagonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlertOctagonIcon, "glaze-alert-octagon-icon", never, {}, {}, never, never, true, never>;
}
export declare class Error404Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Error404Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Error404Icon, "glaze-error-404-icon", never, {}, {}, never, never, true, never>;
}
export declare class ServerOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ServerOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ServerOffIcon, "glaze-server-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlugOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlugOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlugOffIcon, "glaze-plug-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class RefreshAlertIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RefreshAlertIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RefreshAlertIcon, "glaze-refresh-alert-icon", never, {}, {}, never, never, true, never>;
}
export declare class LoaderIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LoaderIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LoaderIcon, "glaze-loader-icon", never, {}, {}, never, never, true, never>;
}
export declare class Loader2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Loader2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Loader2Icon, "glaze-loader-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClockPauseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockPauseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockPauseIcon, "glaze-clock-pause-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleDashedCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleDashedCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleDashedCheckIcon, "glaze-circle-dashed-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class SquareCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SquareCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SquareCheckIcon, "glaze-square-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class SquareXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SquareXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SquareXIcon, "glaze-square-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class ExclamationCircleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ExclamationCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ExclamationCircleIcon, "glaze-exclamation-circle-icon", never, {}, {}, never, never, true, never>;
}
export declare class InfoSquareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<InfoSquareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InfoSquareIcon, "glaze-info-square-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleMinusIcon, "glaze-circle-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellPlusIcon, "glaze-bell-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellCheckIcon, "glaze-bell-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellXIcon, "glaze-bell-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlarmSnoozeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlarmSnoozeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlarmSnoozeIcon, "glaze-alarm-snooze-icon", never, {}, {}, never, never, true, never>;
}
export declare class StopwatchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StopwatchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StopwatchIcon, "glaze-stopwatch-icon", never, {}, {}, never, never, true, never>;
}
export declare class ProgressIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ProgressIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ProgressIcon, "glaze-progress-icon", never, {}, {}, never, never, true, never>;
}
export declare class InboxOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<InboxOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InboxOffIcon, "glaze-inbox-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class SearchOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SearchOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SearchOffIcon, "glaze-search-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderOffIcon, "glaze-folder-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileOffIcon, "glaze-file-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoOffIcon, "glaze-photo-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudOffIcon, "glaze-cloud-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class DatabaseOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseOffIcon, "glaze-database-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class BoxOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoxOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoxOffIcon, "glaze-box-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarOffIcon, "glaze-calendar-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class ListSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListSearchIcon, "glaze-list-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class GhostIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GhostIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GhostIcon, "glaze-ghost-icon", never, {}, {}, never, never, true, never>;
}
export declare class TelescopeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TelescopeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TelescopeIcon, "glaze-telescope-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlantIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlantIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlantIcon, "glaze-plant-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoonStarsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoonStarsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoonStarsIcon, "glaze-moon-stars-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlayerStopIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerStopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerStopIcon, "glaze-player-stop-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlayerSkipBackIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerSkipBackIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerSkipBackIcon, "glaze-player-skip-back-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlayerTrackNextIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerTrackNextIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerTrackNextIcon, "glaze-player-track-next-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlayerTrackPrevIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerTrackPrevIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerTrackPrevIcon, "glaze-player-track-prev-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlayerRecordIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerRecordIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerRecordIcon, "glaze-player-record-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlayerEjectIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerEjectIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerEjectIcon, "glaze-player-eject-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShuffleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShuffleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShuffleIcon, "glaze-shuffle-icon", never, {}, {}, never, never, true, never>;
}
export declare class VolumeOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VolumeOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VolumeOffIcon, "glaze-volume-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class Volume2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Volume2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Volume2Icon, "glaze-volume-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class Volume3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Volume3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Volume3Icon, "glaze-volume-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlaylistIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlaylistIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlaylistIcon, "glaze-playlist-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlaylistAddIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlaylistAddIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlaylistAddIcon, "glaze-playlist-add-icon", never, {}, {}, never, never, true, never>;
}
export declare class PodcastIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PodcastIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PodcastIcon, "glaze-podcast-icon", never, {}, {}, never, never, true, never>;
}
export declare class RadioIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RadioIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RadioIcon, "glaze-radio-icon", never, {}, {}, never, never, true, never>;
}
export declare class SlideshowIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SlideshowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SlideshowIcon, "glaze-slideshow-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClosedCaptionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClosedCaptionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClosedCaptionIcon, "glaze-closed-caption-icon", never, {}, {}, never, never, true, never>;
}
export declare class PictureInPictureIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PictureInPictureIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PictureInPictureIcon, "glaze-picture-in-picture-icon", never, {}, {}, never, never, true, never>;
}
export declare class CastIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CastIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CastIcon, "glaze-cast-icon", never, {}, {}, never, never, true, never>;
}
export declare class MinimizeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MinimizeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MinimizeIcon, "glaze-minimize-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceTvIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceTvIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceTvIcon, "glaze-device-tv-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceSpeakerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceSpeakerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceSpeakerIcon, "glaze-device-speaker-icon", never, {}, {}, never, never, true, never>;
}
export declare class VinylIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VinylIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VinylIcon, "glaze-vinyl-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoPlusIcon, "glaze-photo-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoEditIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoEditIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoEditIcon, "glaze-photo-edit-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoHeartIcon, "glaze-photo-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoSearchIcon, "glaze-photo-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlbumIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlbumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlbumIcon, "glaze-album-icon", never, {}, {}, never, never, true, never>;
}
export declare class CameraRotateIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CameraRotateIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CameraRotateIcon, "glaze-camera-rotate-icon", never, {}, {}, never, never, true, never>;
}
export declare class CameraPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CameraPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CameraPlusIcon, "glaze-camera-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class ApertureIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ApertureIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ApertureIcon, "glaze-aperture-icon", never, {}, {}, never, never, true, never>;
}
export declare class VideoPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VideoPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VideoPlusIcon, "glaze-video-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class ScreenShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScreenShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScreenShareIcon, "glaze-screen-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class RewindBackward10Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RewindBackward10Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RewindBackward10Icon, "glaze-rewind-backward-10-icon", never, {}, {}, never, never, true, never>;
}
export declare class RewindForward10Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RewindForward10Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RewindForward10Icon, "glaze-rewind-forward-10-icon", never, {}, {}, never, never, true, never>;
}
export declare class EqualizerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EqualizerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EqualizerIcon, "glaze-equalizer-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileZipIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileZipIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileZipIcon, "glaze-file-zip-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileMusicIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileMusicIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileMusicIcon, "glaze-file-music-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypePptIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypePptIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypePptIcon, "glaze-file-type-ppt-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileSpreadsheetIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileSpreadsheetIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileSpreadsheetIcon, "glaze-file-spreadsheet-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypePdfIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypePdfIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypePdfIcon, "glaze-file-type-pdf-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeDocIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeDocIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeDocIcon, "glaze-file-type-doc-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeCsvIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeCsvIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeCsvIcon, "glaze-file-type-csv-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeJpgIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeJpgIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeJpgIcon, "glaze-file-type-jpg-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeSvgIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeSvgIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeSvgIcon, "glaze-file-type-svg-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeJsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeJsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeJsIcon, "glaze-file-type-js-icon", never, {}, {}, never, never, true, never>;
}
export declare class FilePlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilePlusIcon, "glaze-file-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileUploadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileUploadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileUploadIcon, "glaze-file-upload-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileDownloadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileDownloadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileDownloadIcon, "glaze-file-download-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileSearchIcon, "glaze-file-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileXIcon, "glaze-file-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileShieldIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileShieldIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileShieldIcon, "glaze-file-shield-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileStarIcon, "glaze-file-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class FilePencilIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilePencilIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilePencilIcon, "glaze-file-pencil-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileDiffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileDiffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileDiffIcon, "glaze-file-diff-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileCertificateIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileCertificateIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileCertificateIcon, "glaze-file-certificate-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileReportIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileReportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileReportIcon, "glaze-file-report-icon", never, {}, {}, never, never, true, never>;
}
export declare class FilesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilesIcon, "glaze-files-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderOpenIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderOpenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderOpenIcon, "glaze-folder-open-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderPlusIcon, "glaze-folder-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderShareIcon, "glaze-folder-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderCogIcon, "glaze-folder-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderStarIcon, "glaze-folder-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderUpIcon, "glaze-folder-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderXIcon, "glaze-folder-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClipboardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClipboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClipboardIcon, "glaze-clipboard-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClipboardCopyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClipboardCopyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClipboardCopyIcon, "glaze-clipboard-copy-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClipboardTextIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClipboardTextIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClipboardTextIcon, "glaze-clipboard-text-icon", never, {}, {}, never, never, true, never>;
}
export declare class NotesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<NotesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NotesIcon, "glaze-notes-icon", never, {}, {}, never, never, true, never>;
}
export declare class NotebookIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<NotebookIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NotebookIcon, "glaze-notebook-icon", never, {}, {}, never, never, true, never>;
}
export declare class Book2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Book2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Book2Icon, "glaze-book-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class BooksIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BooksIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BooksIcon, "glaze-books-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudLockIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudLockIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudLockIcon, "glaze-cloud-lock-icon", never, {}, {}, never, never, true, never>;
}
export declare class HardDriveIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HardDriveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HardDriveIcon, "glaze-hard-drive-icon", never, {}, {}, never, never, true, never>;
}
export declare class AntennaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AntennaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AntennaIcon, "glaze-antenna-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderSearchIcon, "glaze-folder-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypePngIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypePngIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypePngIcon, "glaze-file-type-png-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileUnknownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileUnknownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileUnknownIcon, "glaze-file-unknown-icon", never, {}, {}, never, never, true, never>;
}
export declare class GitMergeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitMergeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitMergeIcon, "glaze-git-merge-icon", never, {}, {}, never, never, true, never>;
}
export declare class GitForkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitForkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitForkIcon, "glaze-git-fork-icon", never, {}, {}, never, never, true, never>;
}
export declare class GitCompareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitCompareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitCompareIcon, "glaze-git-compare-icon", never, {}, {}, never, never, true, never>;
}
export declare class GitCherryPickIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitCherryPickIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitCherryPickIcon, "glaze-git-cherry-pick-icon", never, {}, {}, never, never, true, never>;
}
export declare class BracketsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BracketsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BracketsIcon, "glaze-brackets-icon", never, {}, {}, never, never, true, never>;
}
export declare class BinaryIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BinaryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BinaryIcon, "glaze-binary-icon", never, {}, {}, never, never, true, never>;
}
export declare class RegexIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RegexIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RegexIcon, "glaze-regex-icon", never, {}, {}, never, never, true, never>;
}
export declare class VariableIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VariableIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VariableIcon, "glaze-variable-icon", never, {}, {}, never, never, true, never>;
}
export declare class TestPipeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TestPipeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TestPipeIcon, "glaze-test-pipe-icon", never, {}, {}, never, never, true, never>;
}
export declare class BugOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BugOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BugOffIcon, "glaze-bug-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class ListTreeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListTreeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListTreeIcon, "glaze-list-tree-icon", never, {}, {}, never, never, true, never>;
}
export declare class Terminal2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Terminal2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Terminal2Icon, "glaze-terminal-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class SourceCodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SourceCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SourceCodeIcon, "glaze-source-code-icon", never, {}, {}, never, never, true, never>;
}
export declare class CodeDotsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CodeDotsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CodeDotsIcon, "glaze-code-dots-icon", never, {}, {}, never, never, true, never>;
}
export declare class CodePlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CodePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CodePlusIcon, "glaze-code-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class GitBranchDeletedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitBranchDeletedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitBranchDeletedIcon, "glaze-git-branch-deleted-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceDesktopCodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceDesktopCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceDesktopCodeIcon, "glaze-device-desktop-code-icon", never, {}, {}, never, never, true, never>;
}
export declare class KeyboardShowIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<KeyboardShowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KeyboardShowIcon, "glaze-keyboard-show-icon", never, {}, {}, never, never, true, never>;
}
export declare class HttpGetIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HttpGetIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HttpGetIcon, "glaze-http-get-icon", never, {}, {}, never, never, true, never>;
}
export declare class HttpPostIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HttpPostIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HttpPostIcon, "glaze-http-post-icon", never, {}, {}, never, never, true, never>;
}
export declare class SchemaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SchemaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SchemaIcon, "glaze-schema-icon", never, {}, {}, never, never, true, never>;
}
export declare class HierarchyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HierarchyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HierarchyIcon, "glaze-hierarchy-icon", never, {}, {}, never, never, true, never>;
}
export declare class TopologyStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TopologyStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TopologyStarIcon, "glaze-topology-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class Route2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Route2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Route2Icon, "glaze-route-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class BoltOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoltOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoltOffIcon, "glaze-bolt-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class LogsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LogsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LogsIcon, "glaze-logs-icon", never, {}, {}, never, never, true, never>;
}
export declare class VersionsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VersionsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VersionsIcon, "glaze-versions-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudCodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudCodeIcon, "glaze-cloud-code-icon", never, {}, {}, never, never, true, never>;
}
export declare class Server2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Server2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Server2Icon, "glaze-server-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class DatabaseSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseSearchIcon, "glaze-database-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class TableIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TableIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TableIcon, "glaze-table-icon", never, {}, {}, never, never, true, never>;
}
export declare class TablePlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TablePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TablePlusIcon, "glaze-table-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class InfinityIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<InfinityIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InfinityIcon, "glaze-infinity-icon", never, {}, {}, never, never, true, never>;
}
export declare class BoldIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoldIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoldIcon, "glaze-bold-icon", never, {}, {}, never, never, true, never>;
}
export declare class ItalicIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ItalicIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ItalicIcon, "glaze-italic-icon", never, {}, {}, never, never, true, never>;
}
export declare class UnderlineIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UnderlineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UnderlineIcon, "glaze-underline-icon", never, {}, {}, never, never, true, never>;
}
export declare class StrikethroughIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StrikethroughIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StrikethroughIcon, "glaze-strikethrough-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeadingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeadingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeadingIcon, "glaze-heading-icon", never, {}, {}, never, never, true, never>;
}
export declare class ListIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListIcon, "glaze-list-icon", never, {}, {}, never, never, true, never>;
}
export declare class ListNumbersIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListNumbersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListNumbersIcon, "glaze-list-numbers-icon", never, {}, {}, never, never, true, never>;
}
export declare class ListCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListCheckIcon, "glaze-list-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class ListDetailsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListDetailsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListDetailsIcon, "glaze-list-details-icon", never, {}, {}, never, never, true, never>;
}
export declare class QuoteIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<QuoteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<QuoteIcon, "glaze-quote-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlignLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlignLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlignLeftIcon, "glaze-align-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlignCenterIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlignCenterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlignCenterIcon, "glaze-align-center-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlignRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlignRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlignRightIcon, "glaze-align-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlignJustifiedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlignJustifiedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlignJustifiedIcon, "glaze-align-justified-icon", never, {}, {}, never, never, true, never>;
}
export declare class IndentIncreaseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<IndentIncreaseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IndentIncreaseIcon, "glaze-indent-increase-icon", never, {}, {}, never, never, true, never>;
}
export declare class IndentDecreaseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<IndentDecreaseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IndentDecreaseIcon, "glaze-indent-decrease-icon", never, {}, {}, never, never, true, never>;
}
export declare class TextSizeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextSizeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextSizeIcon, "glaze-text-size-icon", never, {}, {}, never, never, true, never>;
}
export declare class HighlightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HighlightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HighlightIcon, "glaze-highlight-icon", never, {}, {}, never, never, true, never>;
}
export declare class ColorPickerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ColorPickerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ColorPickerIcon, "glaze-color-picker-icon", never, {}, {}, never, never, true, never>;
}
export declare class EraserIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EraserIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EraserIcon, "glaze-eraser-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowBackUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowBackUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowBackUpIcon, "glaze-arrow-back-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowForwardUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowForwardUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowForwardUpIcon, "glaze-arrow-forward-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayersIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayersIcon, "glaze-layers-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShapesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShapesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShapesIcon, "glaze-shapes-icon", never, {}, {}, never, never, true, never>;
}
export declare class LetterCaseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LetterCaseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LetterCaseIcon, "glaze-letter-case-icon", never, {}, {}, never, never, true, never>;
}
export declare class SeparatorHorizontalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SeparatorHorizontalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SeparatorHorizontalIcon, "glaze-separator-horizontal-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClearFormattingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClearFormattingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClearFormattingIcon, "glaze-clear-formatting-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZoomInIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZoomInIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZoomInIcon, "glaze-zoom-in-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZoomOutIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZoomOutIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZoomOutIcon, "glaze-zoom-out-icon", never, {}, {}, never, never, true, never>;
}
export declare class GridDotsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GridDotsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GridDotsIcon, "glaze-grid-dots-icon", never, {}, {}, never, never, true, never>;
}
export declare class RulerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RulerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RulerIcon, "glaze-ruler-icon", never, {}, {}, never, never, true, never>;
}
export declare class PencilPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PencilPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PencilPlusIcon, "glaze-pencil-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class PaintIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PaintIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PaintIcon, "glaze-paint-icon", never, {}, {}, never, never, true, never>;
}
export declare class BucketIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BucketIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BucketIcon, "glaze-bucket-icon", never, {}, {}, never, never, true, never>;
}
export declare class PenToolIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PenToolIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PenToolIcon, "glaze-pen-tool-icon", never, {}, {}, never, never, true, never>;
}
export declare class LassoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LassoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LassoIcon, "glaze-lasso-icon", never, {}, {}, never, never, true, never>;
}
export declare class MarqueeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MarqueeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MarqueeIcon, "glaze-marquee-icon", never, {}, {}, never, never, true, never>;
}
export declare class FrameIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FrameIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FrameIcon, "glaze-frame-icon", never, {}, {}, never, never, true, never>;
}
export declare class BlurIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BlurIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BlurIcon, "glaze-blur-icon", never, {}, {}, never, never, true, never>;
}
export declare class ContrastIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ContrastIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ContrastIcon, "glaze-contrast-icon", never, {}, {}, never, never, true, never>;
}
export declare class FlipHorizontalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FlipHorizontalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlipHorizontalIcon, "glaze-flip-horizontal-icon", never, {}, {}, never, never, true, never>;
}
export declare class RotateIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RotateIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RotateIcon, "glaze-rotate-icon", never, {}, {}, never, never, true, never>;
}
export declare class LinkOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LinkOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LinkOffIcon, "glaze-link-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartDotsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartDotsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartDotsIcon, "glaze-chart-dots-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartHistogramIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartHistogramIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartHistogramIcon, "glaze-chart-histogram-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartFunnelIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartFunnelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartFunnelIcon, "glaze-chart-funnel-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartRadarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartRadarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartRadarIcon, "glaze-chart-radar-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartBubbleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartBubbleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartBubbleIcon, "glaze-chart-bubble-icon", never, {}, {}, never, never, true, never>;
}
export declare class ActivityIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ActivityIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ActivityIcon, "glaze-activity-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReportIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReportIcon, "glaze-report-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReportAnalyticsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReportAnalyticsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReportAnalyticsIcon, "glaze-report-analytics-icon", never, {}, {}, never, never, true, never>;
}
export declare class TimelineIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TimelineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TimelineIcon, "glaze-timeline-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartGridDotsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartGridDotsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartGridDotsIcon, "glaze-chart-grid-dots-icon", never, {}, {}, never, never, true, never>;
}
export declare class Map2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Map2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Map2Icon, "glaze-map-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapPinsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinsIcon, "glaze-map-pins-icon", never, {}, {}, never, never, true, never>;
}
export declare class RouteIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RouteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RouteIcon, "glaze-route-icon", never, {}, {}, never, never, true, never>;
}
export declare class LocationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LocationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LocationIcon, "glaze-location-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrentLocationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrentLocationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrentLocationIcon, "glaze-current-location-icon", never, {}, {}, never, never, true, never>;
}
export declare class GpsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GpsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GpsIcon, "glaze-gps-icon", never, {}, {}, never, never, true, never>;
}
export declare class DirectionsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DirectionsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DirectionsIcon, "glaze-directions-icon", never, {}, {}, never, never, true, never>;
}
export declare class RoadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RoadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RoadIcon, "glaze-road-icon", never, {}, {}, never, never, true, never>;
}
export declare class TrafficLightsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrafficLightsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrafficLightsIcon, "glaze-traffic-lights-icon", never, {}, {}, never, never, true, never>;
}
export declare class ParkingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ParkingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ParkingIcon, "glaze-parking-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapSearchIcon, "glaze-map-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapPinPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinPlusIcon, "glaze-map-pin-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapPinCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinCheckIcon, "glaze-map-pin-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapPinHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinHeartIcon, "glaze-map-pin-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowGuideIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowGuideIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowGuideIcon, "glaze-arrow-guide-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowsSplitIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsSplitIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsSplitIcon, "glaze-arrows-split-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingCommunityIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingCommunityIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingCommunityIcon, "glaze-building-community-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingSkyscraperIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingSkyscraperIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingSkyscraperIcon, "glaze-building-skyscraper-icon", never, {}, {}, never, never, true, never>;
}
export declare class BusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BusIcon, "glaze-bus-icon", never, {}, {}, never, never, true, never>;
}
export declare class WalkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WalkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WalkIcon, "glaze-walk-icon", never, {}, {}, never, never, true, never>;
}
export declare class GasStationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GasStationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GasStationIcon, "glaze-gas-station-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChargingPileIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChargingPileIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChargingPileIcon, "glaze-charging-pile-icon", never, {}, {}, never, never, true, never>;
}
export declare class MotorbikeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MotorbikeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MotorbikeIcon, "glaze-motorbike-icon", never, {}, {}, never, never, true, never>;
}
export declare class ScooterIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScooterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScooterIcon, "glaze-scooter-icon", never, {}, {}, never, never, true, never>;
}
export declare class SteeringWheelIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SteeringWheelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SteeringWheelIcon, "glaze-steering-wheel-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlaneDepartureIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlaneDepartureIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlaneDepartureIcon, "glaze-plane-departure-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlaneArrivalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlaneArrivalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlaneArrivalIcon, "glaze-plane-arrival-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlaneTiltIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlaneTiltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlaneTiltIcon, "glaze-plane-tilt-icon", never, {}, {}, never, never, true, never>;
}
export declare class LuggageIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LuggageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LuggageIcon, "glaze-luggage-icon", never, {}, {}, never, never, true, never>;
}
export declare class PassportIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PassportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PassportIcon, "glaze-passport-icon", never, {}, {}, never, never, true, never>;
}
export declare class BeachIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BeachIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BeachIcon, "glaze-beach-icon", never, {}, {}, never, never, true, never>;
}
export declare class TentIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TentIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TentIcon, "glaze-tent-icon", never, {}, {}, never, never, true, never>;
}
export declare class SailboatIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SailboatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SailboatIcon, "glaze-sailboat-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShipIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShipIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShipIcon, "glaze-ship-icon", never, {}, {}, never, never, true, never>;
}
export declare class TrainIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrainIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrainIcon, "glaze-train-icon", never, {}, {}, never, never, true, never>;
}
export declare class TaxiIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TaxiIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaxiIcon, "glaze-taxi-icon", never, {}, {}, never, never, true, never>;
}
export declare class GlobeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GlobeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GlobeIcon, "glaze-globe-icon", never, {}, {}, never, never, true, never>;
}
export declare class SightseeingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SightseeingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SightseeingIcon, "glaze-sightseeing-icon", never, {}, {}, never, never, true, never>;
}
export declare class SwimmingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SwimmingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SwimmingIcon, "glaze-swimming-icon", never, {}, {}, never, never, true, never>;
}
export declare class AirConditioningIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AirConditioningIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AirConditioningIcon, "glaze-air-conditioning-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingCastleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingCastleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingCastleIcon, "glaze-building-castle-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingBridgeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingBridgeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingBridgeIcon, "glaze-building-bridge-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingLighthouseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingLighthouseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingLighthouseIcon, "glaze-building-lighthouse-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingCarouselIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingCarouselIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingCarouselIcon, "glaze-building-carousel-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingCircusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingCircusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingCircusIcon, "glaze-building-circus-icon", never, {}, {}, never, never, true, never>;
}
export declare class PoolIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PoolIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PoolIcon, "glaze-pool-icon", never, {}, {}, never, never, true, never>;
}
export declare class BedFlatIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BedFlatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BedFlatIcon, "glaze-bed-flat-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarTimeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarTimeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarTimeIcon, "glaze-calendar-time-icon", never, {}, {}, never, never, true, never>;
}
export declare class WorldPinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldPinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldPinIcon, "glaze-world-pin-icon", never, {}, {}, never, never, true, never>;
}
export declare class BackpackIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BackpackIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BackpackIcon, "glaze-backpack-icon", never, {}, {}, never, never, true, never>;
}
export declare class BinocularsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BinocularsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BinocularsIcon, "glaze-binoculars-icon", never, {}, {}, never, never, true, never>;
}
export declare class CamperIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CamperIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CamperIcon, "glaze-camper-icon", never, {}, {}, never, never, true, never>;
}
export declare class HelicopterIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HelicopterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HelicopterIcon, "glaze-helicopter-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlanetIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlanetIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlanetIcon, "glaze-planet-icon", never, {}, {}, never, never, true, never>;
}
export declare class AnchorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AnchorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AnchorIcon, "glaze-anchor-icon", never, {}, {}, never, never, true, never>;
}
export declare class BusStopIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BusStopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BusStopIcon, "glaze-bus-stop-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapRouteIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapRouteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapRouteIcon, "glaze-map-route-icon", never, {}, {}, never, never, true, never>;
}
export declare class HotelServiceIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HotelServiceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HotelServiceIcon, "glaze-hotel-service-icon", never, {}, {}, never, never, true, never>;
}
export declare class CarGarageIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CarGarageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CarGarageIcon, "glaze-car-garage-icon", never, {}, {}, never, never, true, never>;
}
export declare class LicenseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LicenseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LicenseIcon, "glaze-license-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeartRateMonitorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartRateMonitorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartRateMonitorIcon, "glaze-heart-rate-monitor-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeartbeatIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartbeatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartbeatIcon, "glaze-heartbeat-icon", never, {}, {}, never, never, true, never>;
}
export declare class StethoscopeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StethoscopeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StethoscopeIcon, "glaze-stethoscope-icon", never, {}, {}, never, never, true, never>;
}
export declare class VaccineIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VaccineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VaccineIcon, "glaze-vaccine-icon", never, {}, {}, never, never, true, never>;
}
export declare class FirstAidKitIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FirstAidKitIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FirstAidKitIcon, "glaze-first-aid-kit-icon", never, {}, {}, never, never, true, never>;
}
export declare class MedicalCrossIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MedicalCrossIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MedicalCrossIcon, "glaze-medical-cross-icon", never, {}, {}, never, never, true, never>;
}
export declare class ThermometerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ThermometerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ThermometerIcon, "glaze-thermometer-icon", never, {}, {}, never, never, true, never>;
}
export declare class AmbulanceIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AmbulanceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AmbulanceIcon, "glaze-ambulance-icon", never, {}, {}, never, never, true, never>;
}
export declare class HospitalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HospitalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HospitalIcon, "glaze-hospital-icon", never, {}, {}, never, never, true, never>;
}
export declare class DentalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DentalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DentalIcon, "glaze-dental-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeglassIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeglassIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeglassIcon, "glaze-eyeglass-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReportMedicalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReportMedicalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReportMedicalIcon, "glaze-report-medical-icon", never, {}, {}, never, never, true, never>;
}
export declare class LungsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LungsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LungsIcon, "glaze-lungs-icon", never, {}, {}, never, never, true, never>;
}
export declare class VirusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VirusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VirusIcon, "glaze-virus-icon", never, {}, {}, never, never, true, never>;
}
export declare class PillsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PillsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PillsIcon, "glaze-pills-icon", never, {}, {}, never, never, true, never>;
}
export declare class PrescriptionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PrescriptionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PrescriptionIcon, "glaze-prescription-icon", never, {}, {}, never, never, true, never>;
}
export declare class BandageIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BandageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BandageIcon, "glaze-bandage-icon", never, {}, {}, never, never, true, never>;
}
export declare class EmergencyBedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EmergencyBedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EmergencyBedIcon, "glaze-emergency-bed-icon", never, {}, {}, never, never, true, never>;
}
export declare class NurseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<NurseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NurseIcon, "glaze-nurse-icon", never, {}, {}, never, never, true, never>;
}
export declare class MassageIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MassageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MassageIcon, "glaze-massage-icon", never, {}, {}, never, never, true, never>;
}
export declare class MicroscopeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MicroscopeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MicroscopeIcon, "glaze-microscope-icon", never, {}, {}, never, never, true, never>;
}
export declare class DnaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DnaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DnaIcon, "glaze-dna-icon", never, {}, {}, never, never, true, never>;
}
export declare class BloodDropIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BloodDropIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BloodDropIcon, "glaze-blood-drop-icon", never, {}, {}, never, never, true, never>;
}
export declare class WeightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WeightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WeightIcon, "glaze-weight-icon", never, {}, {}, never, never, true, never>;
}
export declare class YogaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<YogaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<YogaIcon, "glaze-yoga-icon", never, {}, {}, never, never, true, never>;
}
export declare class SleepIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SleepIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SleepIcon, "glaze-sleep-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeartHandshakeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartHandshakeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartHandshakeIcon, "glaze-heart-handshake-icon", never, {}, {}, never, never, true, never>;
}
export declare class WheelchairIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WheelchairIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WheelchairIcon, "glaze-wheelchair-icon", never, {}, {}, never, never, true, never>;
}
export declare class EarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EarIcon, "glaze-ear-icon", never, {}, {}, never, never, true, never>;
}
export declare class BoneIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoneIcon, "glaze-bone-icon", never, {}, {}, never, never, true, never>;
}
export declare class BabyCarriageIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BabyCarriageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BabyCarriageIcon, "glaze-baby-carriage-icon", never, {}, {}, never, never, true, never>;
}
export declare class BabyBottleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BabyBottleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BabyBottleIcon, "glaze-baby-bottle-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarHeartIcon, "glaze-calendar-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class RunIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RunIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RunIcon, "glaze-run-icon", never, {}, {}, never, never, true, never>;
}
export declare class BarbellIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BarbellIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BarbellIcon, "glaze-barbell-icon", never, {}, {}, never, never, true, never>;
}
export declare class StretchingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StretchingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StretchingIcon, "glaze-stretching-icon", never, {}, {}, never, never, true, never>;
}
export declare class BallFootballIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallFootballIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallFootballIcon, "glaze-ball-football-icon", never, {}, {}, never, never, true, never>;
}
export declare class BallBasketballIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallBasketballIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallBasketballIcon, "glaze-ball-basketball-icon", never, {}, {}, never, never, true, never>;
}
export declare class BallTennisIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallTennisIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallTennisIcon, "glaze-ball-tennis-icon", never, {}, {}, never, never, true, never>;
}
export declare class BallBaseballIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallBaseballIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallBaseballIcon, "glaze-ball-baseball-icon", never, {}, {}, never, never, true, never>;
}
export declare class BallVolleyballIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallVolleyballIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallVolleyballIcon, "glaze-ball-volleyball-icon", never, {}, {}, never, never, true, never>;
}
export declare class BallAmericanFootballIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallAmericanFootballIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallAmericanFootballIcon, "glaze-ball-american-football-icon", never, {}, {}, never, never, true, never>;
}
export declare class BallBowlingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallBowlingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallBowlingIcon, "glaze-ball-bowling-icon", never, {}, {}, never, never, true, never>;
}
export declare class GolfIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GolfIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GolfIcon, "glaze-golf-icon", never, {}, {}, never, never, true, never>;
}
export declare class KarateIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<KarateIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KarateIcon, "glaze-karate-icon", never, {}, {}, never, never, true, never>;
}
export declare class TreadmillIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TreadmillIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TreadmillIcon, "glaze-treadmill-icon", never, {}, {}, never, never, true, never>;
}
export declare class SkateboardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SkateboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SkateboardIcon, "glaze-skateboard-icon", never, {}, {}, never, never, true, never>;
}
export declare class SkiJumpingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SkiJumpingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SkiJumpingIcon, "glaze-ski-jumping-icon", never, {}, {}, never, never, true, never>;
}
export declare class KayakIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<KayakIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KayakIcon, "glaze-kayak-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlayFootballIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayFootballIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayFootballIcon, "glaze-play-football-icon", never, {}, {}, never, never, true, never>;
}
export declare class MedalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MedalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MedalIcon, "glaze-medal-icon", never, {}, {}, never, never, true, never>;
}
export declare class Medal2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Medal2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Medal2Icon, "glaze-medal-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class PodiumIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PodiumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PodiumIcon, "glaze-podium-icon", never, {}, {}, never, never, true, never>;
}
export declare class TournamentIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TournamentIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TournamentIcon, "glaze-tournament-icon", never, {}, {}, never, never, true, never>;
}
export declare class ScoreboardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScoreboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScoreboardIcon, "glaze-scoreboard-icon", never, {}, {}, never, never, true, never>;
}
export declare class PingPongIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PingPongIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PingPongIcon, "glaze-ping-pong-icon", never, {}, {}, never, never, true, never>;
}
export declare class TrekkingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrekkingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrekkingIcon, "glaze-trekking-icon", never, {}, {}, never, never, true, never>;
}
export declare class FishHookIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FishHookIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FishHookIcon, "glaze-fish-hook-icon", never, {}, {}, never, never, true, never>;
}
export declare class AccessibleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AccessibleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AccessibleIcon, "glaze-accessible-icon", never, {}, {}, never, never, true, never>;
}
export declare class BrailleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BrailleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BrailleIcon, "glaze-braille-icon", never, {}, {}, never, never, true, never>;
}
export declare class EarOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EarOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EarOffIcon, "glaze-ear-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class SignLanguageIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SignLanguageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SignLanguageIcon, "glaze-sign-language-icon", never, {}, {}, never, never, true, never>;
}
export declare class TextRecognitionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextRecognitionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextRecognitionIcon, "glaze-text-recognition-icon", never, {}, {}, never, never, true, never>;
}
export declare class Contrast2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Contrast2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Contrast2Icon, "glaze-contrast-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class TextIncreaseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextIncreaseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextIncreaseIcon, "glaze-text-increase-icon", never, {}, {}, never, never, true, never>;
}
export declare class TextDecreaseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextDecreaseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextDecreaseIcon, "glaze-text-decrease-icon", never, {}, {}, never, never, true, never>;
}
export declare class EarScanIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EarScanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EarScanIcon, "glaze-ear-scan-icon", never, {}, {}, never, never, true, never>;
}
export declare class LifebuoyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LifebuoyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LifebuoyIcon, "glaze-lifebuoy-icon", never, {}, {}, never, never, true, never>;
}
export declare class SchoolIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SchoolIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SchoolIcon, "glaze-school-icon", never, {}, {}, never, never, true, never>;
}
export declare class CertificateIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CertificateIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CertificateIcon, "glaze-certificate-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChalkboardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChalkboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChalkboardIcon, "glaze-chalkboard-icon", never, {}, {}, never, never, true, never>;
}
export declare class MathIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MathIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MathIcon, "glaze-math-icon", never, {}, {}, never, never, true, never>;
}
export declare class AbcIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AbcIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AbcIcon, "glaze-abc-icon", never, {}, {}, never, never, true, never>;
}
export declare class QuizIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<QuizIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<QuizIcon, "glaze-quiz-icon", never, {}, {}, never, never, true, never>;
}
export declare class PencilMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PencilMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PencilMinusIcon, "glaze-pencil-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class SchoolBellIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SchoolBellIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SchoolBellIcon, "glaze-school-bell-icon", never, {}, {}, never, never, true, never>;
}
export declare class RulerMeasureIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RulerMeasureIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RulerMeasureIcon, "glaze-ruler-measure-icon", never, {}, {}, never, never, true, never>;
}
export declare class TriangleSquareCircleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TriangleSquareCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TriangleSquareCircleIcon, "glaze-triangle-square-circle-icon", never, {}, {}, never, never, true, never>;
}
export declare class MathFunctionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MathFunctionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MathFunctionIcon, "glaze-math-function-icon", never, {}, {}, never, never, true, never>;
}
export declare class MathSymbolsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MathSymbolsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MathSymbolsIcon, "glaze-math-symbols-icon", never, {}, {}, never, never, true, never>;
}
export declare class SumIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SumIcon, "glaze-sum-icon", never, {}, {}, never, never, true, never>;
}
export declare class MathXyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MathXyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MathXyIcon, "glaze-math-xy-icon", never, {}, {}, never, never, true, never>;
}
export declare class WritingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WritingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WritingIcon, "glaze-writing-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlphabetLatinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlphabetLatinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlphabetLatinIcon, "glaze-alphabet-latin-icon", never, {}, {}, never, never, true, never>;
}
export declare class LanguageHiraganaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LanguageHiraganaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LanguageHiraganaIcon, "glaze-language-hiragana-icon", never, {}, {}, never, never, true, never>;
}
export declare class BookmarksIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookmarksIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookmarksIcon, "glaze-bookmarks-icon", never, {}, {}, never, never, true, never>;
}
export declare class BookUploadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookUploadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookUploadIcon, "glaze-book-upload-icon", never, {}, {}, never, never, true, never>;
}
export declare class PresentationAnalyticsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PresentationAnalyticsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PresentationAnalyticsIcon, "glaze-presentation-analytics-icon", never, {}, {}, never, never, true, never>;
}
export declare class GavelIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GavelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GavelIcon, "glaze-gavel-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudStormIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudStormIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudStormIcon, "glaze-cloud-storm-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudSnowIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudSnowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudSnowIcon, "glaze-cloud-snow-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudFogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudFogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudFogIcon, "glaze-cloud-fog-icon", never, {}, {}, never, never, true, never>;
}
export declare class SunLowIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunLowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunLowIcon, "glaze-sun-low-icon", never, {}, {}, never, never, true, never>;
}
export declare class TemperatureIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TemperatureIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TemperatureIcon, "glaze-temperature-icon", never, {}, {}, never, never, true, never>;
}
export declare class TemperatureSunIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TemperatureSunIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TemperatureSunIcon, "glaze-temperature-sun-icon", never, {}, {}, never, never, true, never>;
}
export declare class TemperatureSnowIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TemperatureSnowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TemperatureSnowIcon, "glaze-temperature-snow-icon", never, {}, {}, never, never, true, never>;
}
export declare class TemperatureFahrenheitIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TemperatureFahrenheitIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TemperatureFahrenheitIcon, "glaze-temperature-fahrenheit-icon", never, {}, {}, never, never, true, never>;
}
export declare class SunriseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunriseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunriseIcon, "glaze-sunrise-icon", never, {}, {}, never, never, true, never>;
}
export declare class SunsetIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunsetIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunsetIcon, "glaze-sunset-icon", never, {}, {}, never, never, true, never>;
}
export declare class HazeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HazeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HazeIcon, "glaze-haze-icon", never, {}, {}, never, never, true, never>;
}
export declare class TornadoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TornadoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TornadoIcon, "glaze-tornado-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudBoltIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudBoltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudBoltIcon, "glaze-cloud-bolt-icon", never, {}, {}, never, never, true, never>;
}
export declare class UmbrellaClosedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UmbrellaClosedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UmbrellaClosedIcon, "glaze-umbrella-closed-icon", never, {}, {}, never, never, true, never>;
}
export declare class WindsockIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WindsockIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WindsockIcon, "glaze-windsock-icon", never, {}, {}, never, never, true, never>;
}
export declare class UvIndexIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UvIndexIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UvIndexIcon, "glaze-uv-index-icon", never, {}, {}, never, never, true, never>;
}
export declare class DropletHalfIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DropletHalfIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DropletHalfIcon, "glaze-droplet-half-icon", never, {}, {}, never, never, true, never>;
}
export declare class StormIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StormIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StormIcon, "glaze-storm-icon", never, {}, {}, never, never, true, never>;
}
export declare class SnowmanIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SnowmanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SnowmanIcon, "glaze-snowman-icon", never, {}, {}, never, never, true, never>;
}
export declare class SunWindIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunWindIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunWindIcon, "glaze-sun-wind-icon", never, {}, {}, never, never, true, never>;
}
export declare class Moon2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Moon2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Moon2Icon, "glaze-moon-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class BurgerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BurgerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BurgerIcon, "glaze-burger-icon", never, {}, {}, never, never, true, never>;
}
export declare class SaladIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SaladIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SaladIcon, "glaze-salad-icon", never, {}, {}, never, never, true, never>;
}
export declare class SoupIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SoupIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SoupIcon, "glaze-soup-icon", never, {}, {}, never, never, true, never>;
}
export declare class BreadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BreadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BreadIcon, "glaze-bread-icon", never, {}, {}, never, never, true, never>;
}
export declare class CheeseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CheeseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CheeseIcon, "glaze-cheese-icon", never, {}, {}, never, never, true, never>;
}
export declare class EggIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EggIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EggIcon, "glaze-egg-icon", never, {}, {}, never, never, true, never>;
}
export declare class FishIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FishIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FishIcon, "glaze-fish-icon", never, {}, {}, never, never, true, never>;
}
export declare class MeatIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MeatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MeatIcon, "glaze-meat-icon", never, {}, {}, never, never, true, never>;
}
export declare class CarrotIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CarrotIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CarrotIcon, "glaze-carrot-icon", never, {}, {}, never, never, true, never>;
}
export declare class LemonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LemonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LemonIcon, "glaze-lemon-icon", never, {}, {}, never, never, true, never>;
}
export declare class CherryIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CherryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CherryIcon, "glaze-cherry-icon", never, {}, {}, never, never, true, never>;
}
export declare class IceCreamIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<IceCreamIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IceCreamIcon, "glaze-ice-cream-icon", never, {}, {}, never, never, true, never>;
}
export declare class CakeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CakeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CakeIcon, "glaze-cake-icon", never, {}, {}, never, never, true, never>;
}
export declare class CupIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CupIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CupIcon, "glaze-cup-icon", never, {}, {}, never, never, true, never>;
}
export declare class BeerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BeerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BeerIcon, "glaze-beer-icon", never, {}, {}, never, never, true, never>;
}
export declare class GlassFullIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GlassFullIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GlassFullIcon, "glaze-glass-full-icon", never, {}, {}, never, never, true, never>;
}
export declare class BottleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BottleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BottleIcon, "glaze-bottle-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChefHatIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChefHatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChefHatIcon, "glaze-chef-hat-icon", never, {}, {}, never, never, true, never>;
}
export declare class ToolsKitchenIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ToolsKitchenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ToolsKitchenIcon, "glaze-tools-kitchen-icon", never, {}, {}, never, never, true, never>;
}
export declare class PepperIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PepperIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PepperIcon, "glaze-pepper-icon", never, {}, {}, never, never, true, never>;
}
export declare class MilkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MilkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MilkIcon, "glaze-milk-icon", never, {}, {}, never, never, true, never>;
}
export declare class CandyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CandyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CandyIcon, "glaze-candy-icon", never, {}, {}, never, never, true, never>;
}
export declare class CookieManIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CookieManIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CookieManIcon, "glaze-cookie-man-icon", never, {}, {}, never, never, true, never>;
}
export declare class CakeRollIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CakeRollIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CakeRollIcon, "glaze-cake-roll-icon", never, {}, {}, never, never, true, never>;
}
export declare class AvocadoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AvocadoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AvocadoIcon, "glaze-avocado-icon", never, {}, {}, never, never, true, never>;
}
export declare class MushroomIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MushroomIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MushroomIcon, "glaze-mushroom-icon", never, {}, {}, never, never, true, never>;
}
export declare class GrillIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GrillIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GrillIcon, "glaze-grill-icon", never, {}, {}, never, never, true, never>;
}
export declare class CookerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CookerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CookerIcon, "glaze-cooker-icon", never, {}, {}, never, never, true, never>;
}
export declare class SausageIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SausageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SausageIcon, "glaze-sausage-icon", never, {}, {}, never, never, true, never>;
}
export declare class BaguetteIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BaguetteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BaguetteIcon, "glaze-baguette-icon", never, {}, {}, never, never, true, never>;
}
export declare class LollipopIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LollipopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LollipopIcon, "glaze-lollipop-icon", never, {}, {}, never, never, true, never>;
}
export declare class GlassCocktailIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GlassCocktailIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GlassCocktailIcon, "glaze-glass-cocktail-icon", never, {}, {}, never, never, true, never>;
}
export declare class CupOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CupOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CupOffIcon, "glaze-cup-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class IceSkatingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<IceSkatingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IceSkatingIcon, "glaze-ice-skating-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingStadiumIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingStadiumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingStadiumIcon, "glaze-building-stadium-icon", never, {}, {}, never, never, true, never>;
}
export declare class IceCream2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<IceCream2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IceCream2Icon, "glaze-ice-cream-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingCottageIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingCottageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingCottageIcon, "glaze-building-cottage-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChecklistIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChecklistIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChecklistIcon, "glaze-checklist-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleNumber1Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleNumber1Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleNumber1Icon, "glaze-circle-number-1-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleNumber2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleNumber2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleNumber2Icon, "glaze-circle-number-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleNumber3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleNumber3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleNumber3Icon, "glaze-circle-number-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleNumber4Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleNumber4Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleNumber4Icon, "glaze-circle-number-4-icon", never, {}, {}, never, never, true, never>;
}
export declare class StepForwardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StepForwardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StepForwardIcon, "glaze-step-forward-icon", never, {}, {}, never, never, true, never>;
}
export declare class InviteIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<InviteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InviteIcon, "glaze-invite-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlayCardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayCardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayCardIcon, "glaze-play-card-icon", never, {}, {}, never, never, true, never>;
}
export declare class WeatherIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WeatherIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WeatherIcon, "glaze-weather-icon", never, {}, {}, never, never, true, never>;
}
export declare class BrowserIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BrowserIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BrowserIcon, "glaze-browser-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutCardsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutCardsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutCardsIcon, "glaze-layout-cards-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutListIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutListIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutListIcon, "glaze-layout-list-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutGridAddIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutGridAddIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutGridAddIcon, "glaze-layout-grid-add-icon", never, {}, {}, never, never, true, never>;
}
export declare class AppWindowIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AppWindowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AppWindowIcon, "glaze-app-window-icon", never, {}, {}, never, never, true, never>;
}
export declare class CategoryIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CategoryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CategoryIcon, "glaze-category-icon", never, {}, {}, never, never, true, never>;
}
export declare class CategoryPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CategoryPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CategoryPlusIcon, "glaze-category-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class SortAscendingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SortAscendingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SortAscendingIcon, "glaze-sort-ascending-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowsSortIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsSortIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsSortIcon, "glaze-arrows-sort-icon", never, {}, {}, never, never, true, never>;
}
export declare class SelectorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SelectorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SelectorIcon, "glaze-selector-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChevronDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChevronDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChevronDownIcon, "glaze-chevron-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChevronRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChevronRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChevronRightIcon, "glaze-chevron-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowLeftIcon, "glaze-arrow-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowRightIcon, "glaze-arrow-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowUpIcon, "glaze-arrow-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowDownIcon, "glaze-arrow-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowsMaximizeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsMaximizeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsMaximizeIcon, "glaze-arrows-maximize-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowsMinimizeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsMinimizeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsMinimizeIcon, "glaze-arrows-minimize-icon", never, {}, {}, never, never, true, never>;
}
export declare class RefreshDotIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RefreshDotIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RefreshDotIcon, "glaze-refresh-dot-icon", never, {}, {}, never, never, true, never>;
}
export declare class DragDropIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DragDropIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DragDropIcon, "glaze-drag-drop-icon", never, {}, {}, never, never, true, never>;
}
export declare class GripVerticalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GripVerticalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GripVerticalIcon, "glaze-grip-vertical-icon", never, {}, {}, never, never, true, never>;
}
export declare class PinnedOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PinnedOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PinnedOffIcon, "glaze-pinned-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class BookmarkPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookmarkPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookmarkPlusIcon, "glaze-bookmark-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceWatchHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceWatchHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceWatchHeartIcon, "glaze-device-watch-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceAirpodsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceAirpodsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceAirpodsIcon, "glaze-device-airpods-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceGamepad2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceGamepad2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceGamepad2Icon, "glaze-device-gamepad-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceCameraPhoneIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceCameraPhoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceCameraPhoneIcon, "glaze-device-camera-phone-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceImacIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceImacIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceImacIcon, "glaze-device-imac-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceIpadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceIpadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceIpadIcon, "glaze-device-ipad-icon", never, {}, {}, never, never, true, never>;
}
export declare class RouterIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RouterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RouterIcon, "glaze-router-icon", never, {}, {}, never, never, true, never>;
}
export declare class UsbIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UsbIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UsbIcon, "glaze-usb-icon", never, {}, {}, never, never, true, never>;
}
export declare class BatteryChargingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BatteryChargingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BatteryChargingIcon, "glaze-battery-charging-icon", never, {}, {}, never, never, true, never>;
}
export declare class Battery1Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Battery1Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Battery1Icon, "glaze-battery-1-icon", never, {}, {}, never, never, true, never>;
}
export declare class Cpu2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Cpu2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Cpu2Icon, "glaze-cpu-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class ServerBoltIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ServerBoltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ServerBoltIcon, "glaze-server-bolt-icon", never, {}, {}, never, never, true, never>;
}
export declare class SatelliteIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SatelliteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SatelliteIcon, "glaze-satellite-icon", never, {}, {}, never, never, true, never>;
}
export declare class LampIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LampIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LampIcon, "glaze-lamp-icon", never, {}, {}, never, never, true, never>;
}
export declare class Home2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Home2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Home2Icon, "glaze-home-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArmchairIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArmchairIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArmchairIcon, "glaze-armchair-icon", never, {}, {}, never, never, true, never>;
}
export declare class BathIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BathIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BathIcon, "glaze-bath-icon", never, {}, {}, never, never, true, never>;
}
export declare class WashMachineIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WashMachineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WashMachineIcon, "glaze-wash-machine-icon", never, {}, {}, never, never, true, never>;
}
export declare class FridgeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FridgeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FridgeIcon, "glaze-fridge-icon", never, {}, {}, never, never, true, never>;
}
export declare class HangerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HangerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HangerIcon, "glaze-hanger-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoeIcon, "glaze-shoe-icon", never, {}, {}, never, never, true, never>;
}
export declare class SunglassesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunglassesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunglassesIcon, "glaze-sunglasses-icon", never, {}, {}, never, never, true, never>;
}
export declare class HammerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HammerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HammerIcon, "glaze-hammer-icon", never, {}, {}, never, never, true, never>;
}
export declare class NeedleThreadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<NeedleThreadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NeedleThreadIcon, "glaze-needle-thread-icon", never, {}, {}, never, never, true, never>;
}
export declare class DogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DogIcon, "glaze-dog-icon", never, {}, {}, never, never, true, never>;
}
export declare class CatIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CatIcon, "glaze-cat-icon", never, {}, {}, never, never, true, never>;
}
export declare class FishBoneIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FishBoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FishBoneIcon, "glaze-fish-bone-icon", never, {}, {}, never, never, true, never>;
}
export declare class TreeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TreeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TreeIcon, "glaze-tree-icon", never, {}, {}, never, never, true, never>;
}
export declare class TreesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TreesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TreesIcon, "glaze-trees-icon", never, {}, {}, never, never, true, never>;
}
export declare class CactusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CactusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CactusIcon, "glaze-cactus-icon", never, {}, {}, never, never, true, never>;
}
export declare class FeatherIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FeatherIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FeatherIcon, "glaze-feather-icon", never, {}, {}, never, never, true, never>;
}
export declare class RecycleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RecycleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RecycleIcon, "glaze-recycle-icon", never, {}, {}, never, never, true, never>;
}
export declare class SpiderIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SpiderIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SpiderIcon, "glaze-spider-icon", never, {}, {}, never, never, true, never>;
}
export declare class WaveSineIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WaveSineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WaveSineIcon, "glaze-wave-sine-icon", never, {}, {}, never, never, true, never>;
}
export declare class VolcanoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VolcanoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VolcanoIcon, "glaze-volcano-icon", never, {}, {}, never, never, true, never>;
}
export declare class FanIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FanIcon, "glaze-fan-icon", never, {}, {}, never, never, true, never>;
}
export declare class StrataIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StrataIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StrataIcon, "glaze-strata-icon", never, {}, {}, never, never, true, never>;
}
export declare class PinchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PinchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PinchIcon, "glaze-pinch-icon", never, {}, {}, never, never, true, never>;
}
export declare class PinwheelIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PinwheelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PinwheelIcon, "glaze-pinwheel-icon", never, {}, {}, never, never, true, never>;
}
export declare class HalvesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HalvesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HalvesIcon, "glaze-halves-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArchesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArchesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArchesIcon, "glaze-arches-icon", never, {}, {}, never, never, true, never>;
}
export declare class SparkleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SparkleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SparkleIcon, "glaze-sparkle-icon", never, {}, {}, never, never, true, never>;
}
export declare class BowlIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BowlIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BowlIcon, "glaze-bowl-icon", never, {}, {}, never, never, true, never>;
}
export declare class OpenBookIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<OpenBookIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OpenBookIcon, "glaze-open-book-icon", never, {}, {}, never, never, true, never>;
}
export declare class RippleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RippleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RippleIcon, "glaze-ripple-icon", never, {}, {}, never, never, true, never>;
}
export declare class DoorwayIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DoorwayIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DoorwayIcon, "glaze-doorway-icon", never, {}, {}, never, never, true, never>;
}
export declare class SunburstIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunburstIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunburstIcon, "glaze-sunburst-icon", never, {}, {}, never, never, true, never>;
}
export declare class CrescentsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CrescentsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CrescentsIcon, "glaze-crescents-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloverIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloverIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloverIcon, "glaze-clover-icon", never, {}, {}, never, never, true, never>;
}
export declare class PeaksIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PeaksIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PeaksIcon, "glaze-peaks-icon", never, {}, {}, never, never, true, never>;
}
export declare class TideIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TideIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TideIcon, "glaze-tide-icon", never, {}, {}, never, never, true, never>;
}
export declare class VortexIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VortexIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VortexIcon, "glaze-vortex-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChaliceIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChaliceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChaliceIcon, "glaze-chalice-icon", never, {}, {}, never, never, true, never>;
}
export declare class SproutIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SproutIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SproutIcon, "glaze-sprout-icon", never, {}, {}, never, never, true, never>;
}
export declare class RainbowIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RainbowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RainbowIcon, "glaze-rainbow-icon", never, {}, {}, never, never, true, never>;
}
export declare class QuatrefoilIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<QuatrefoilIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<QuatrefoilIcon, "glaze-quatrefoil-icon", never, {}, {}, never, never, true, never>;
}
export declare class TurnIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TurnIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TurnIcon, "glaze-turn-icon", never, {}, {}, never, never, true, never>;
}
export declare class CubicIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CubicIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CubicIcon, "glaze-cubic-icon", never, {}, {}, never, never, true, never>;
}
export declare class MirrorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MirrorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MirrorIcon, "glaze-mirror-icon", never, {}, {}, never, never, true, never>;
}
export declare class BloomIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BloomIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BloomIcon, "glaze-bloom-icon", never, {}, {}, never, never, true, never>;
}
export declare class LodestarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LodestarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LodestarIcon, "glaze-lodestar-icon", never, {}, {}, never, never, true, never>;
}
export declare class VennIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VennIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VennIcon, "glaze-venn-icon", never, {}, {}, never, never, true, never>;
}
export declare class HorizonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HorizonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HorizonIcon, "glaze-horizon-icon", never, {}, {}, never, never, true, never>;
}
export declare class GazeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GazeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GazeIcon, "glaze-gaze-icon", never, {}, {}, never, never, true, never>;
}
export declare class PillarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PillarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PillarIcon, "glaze-pillar-icon", never, {}, {}, never, never, true, never>;
}
export declare class GroveIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GroveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GroveIcon, "glaze-grove-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhasesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhasesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhasesIcon, "glaze-phases-icon", never, {}, {}, never, never, true, never>;
}
export declare class SlopeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SlopeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SlopeIcon, "glaze-slope-icon", never, {}, {}, never, never, true, never>;
}
export declare class WindowIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WindowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WindowIcon, "glaze-window-icon", never, {}, {}, never, never, true, never>;
}
export declare class GustIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GustIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GustIcon, "glaze-gust-icon", never, {}, {}, never, never, true, never>;
}
export declare class LotusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LotusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LotusIcon, "glaze-lotus-icon", never, {}, {}, never, never, true, never>;
}
export declare class StairsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StairsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StairsIcon, "glaze-stairs-icon", never, {}, {}, never, never, true, never>;
}
export declare class OrbitIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<OrbitIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OrbitIcon, "glaze-orbit-icon", never, {}, {}, never, never, true, never>;
}
export declare class PetalsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PetalsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PetalsIcon, "glaze-petals-icon", never, {}, {}, never, never, true, never>;
}
export declare class SeedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SeedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SeedIcon, "glaze-seed-icon", never, {}, {}, never, never, true, never>;
}
export declare class EclipseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EclipseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EclipseIcon, "glaze-eclipse-icon", never, {}, {}, never, never, true, never>;
}
export declare class MosaicIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MosaicIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MosaicIcon, "glaze-mosaic-icon", never, {}, {}, never, never, true, never>;
}
export declare class CairnIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CairnIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CairnIcon, "glaze-cairn-icon", never, {}, {}, never, never, true, never>;
}
export declare class CometIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CometIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CometIcon, "glaze-comet-icon", never, {}, {}, never, never, true, never>;
}
export declare class PrismIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PrismIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PrismIcon, "glaze-prism-icon", never, {}, {}, never, never, true, never>;
}
export declare class HiveIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HiveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HiveIcon, "glaze-hive-icon", never, {}, {}, never, never, true, never>;
}
export declare class DewIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DewIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DewIcon, "glaze-dew-icon", never, {}, {}, never, never, true, never>;
}
export declare class NautilusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<NautilusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NautilusIcon, "glaze-nautilus-icon", never, {}, {}, never, never, true, never>;
}
export declare class AscendIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AscendIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AscendIcon, "glaze-ascend-icon", never, {}, {}, never, never, true, never>;
}
export declare class OctagramIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<OctagramIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OctagramIcon, "glaze-octagram-icon", never, {}, {}, never, never, true, never>;
}
export declare class AqueductIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AqueductIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AqueductIcon, "glaze-aqueduct-icon", never, {}, {}, never, never, true, never>;
}
export declare class MeanderIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MeanderIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MeanderIcon, "glaze-meander-icon", never, {}, {}, never, never, true, never>;
}
export declare class WeaveIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WeaveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WeaveIcon, "glaze-weave-icon", never, {}, {}, never, never, true, never>;
}
export declare class TunnelIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TunnelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TunnelIcon, "glaze-tunnel-icon", never, {}, {}, never, never, true, never>;
}
export declare class LatticeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LatticeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LatticeIcon, "glaze-lattice-icon", never, {}, {}, never, never, true, never>;
}
export declare class CadenceIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CadenceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CadenceIcon, "glaze-cadence-icon", never, {}, {}, never, never, true, never>;
}
export declare class FacetsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FacetsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FacetsIcon, "glaze-facets-icon", never, {}, {}, never, never, true, never>;
}
export declare class TiersIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TiersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TiersIcon, "glaze-tiers-icon", never, {}, {}, never, never, true, never>;
}
export declare class BubblesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BubblesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BubblesIcon, "glaze-bubbles-icon", never, {}, {}, never, never, true, never>;
}
export declare class KeystoneIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<KeystoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KeystoneIcon, "glaze-keystone-icon", never, {}, {}, never, never, true, never>;
}
export declare class AsterIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AsterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AsterIcon, "glaze-aster-icon", never, {}, {}, never, never, true, never>;
}
export declare class BegoniaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BegoniaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BegoniaIcon, "glaze-begonia-icon", never, {}, {}, never, never, true, never>;
}
export declare class BluebellIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BluebellIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BluebellIcon, "glaze-bluebell-icon", never, {}, {}, never, never, true, never>;
}
export declare class ButterflyPeaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ButterflyPeaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ButterflyPeaIcon, "glaze-butterfly-pea-icon", never, {}, {}, never, never, true, never>;
}
export declare class CamelliaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CamelliaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CamelliaIcon, "glaze-camellia-icon", never, {}, {}, never, never, true, never>;
}
export declare class CarnationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CarnationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CarnationIcon, "glaze-carnation-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChampaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChampaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChampaIcon, "glaze-champa-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChrysanthemumIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChrysanthemumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChrysanthemumIcon, "glaze-chrysanthemum-icon", never, {}, {}, never, never, true, never>;
}
export declare class CornflowerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CornflowerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CornflowerIcon, "glaze-cornflower-icon", never, {}, {}, never, never, true, never>;
}
export declare class CosmosIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CosmosIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CosmosIcon, "glaze-cosmos-icon", never, {}, {}, never, never, true, never>;
}
export declare class CrocusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CrocusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CrocusIcon, "glaze-crocus-icon", never, {}, {}, never, never, true, never>;
}
export declare class DahliaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DahliaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DahliaIcon, "glaze-dahlia-icon", never, {}, {}, never, never, true, never>;
}
export declare class ForgetMeNotIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ForgetMeNotIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ForgetMeNotIcon, "glaze-forget-me-not-icon", never, {}, {}, never, never, true, never>;
}
export declare class FrangipaniIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FrangipaniIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FrangipaniIcon, "glaze-frangipani-icon", never, {}, {}, never, never, true, never>;
}
export declare class GeraniumIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GeraniumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GeraniumIcon, "glaze-geranium-icon", never, {}, {}, never, never, true, never>;
}
export declare class GerberaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GerberaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GerberaIcon, "glaze-gerbera-icon", never, {}, {}, never, never, true, never>;
}
export declare class GulmoharIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GulmoharIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GulmoharIcon, "glaze-gulmohar-icon", never, {}, {}, never, never, true, never>;
}
export declare class HibiscusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HibiscusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HibiscusIcon, "glaze-hibiscus-icon", never, {}, {}, never, never, true, never>;
}
export declare class IrisIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<IrisIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IrisIcon, "glaze-iris-icon", never, {}, {}, never, never, true, never>;
}
export declare class JasmineIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<JasmineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<JasmineIcon, "glaze-jasmine-icon", never, {}, {}, never, never, true, never>;
}
export declare class KamalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<KamalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KamalIcon, "glaze-kamal-icon", never, {}, {}, never, never, true, never>;
}
export declare class KolamIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<KolamIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KolamIcon, "glaze-kolam-icon", never, {}, {}, never, never, true, never>;
}
export declare class LantanaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LantanaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LantanaIcon, "glaze-lantana-icon", never, {}, {}, never, never, true, never>;
}
export declare class LilyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LilyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LilyIcon, "glaze-lily-icon", never, {}, {}, never, never, true, never>;
}
export declare class MagnoliaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MagnoliaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MagnoliaIcon, "glaze-magnolia-icon", never, {}, {}, never, never, true, never>;
}
export declare class MallowIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MallowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MallowIcon, "glaze-mallow-icon", never, {}, {}, never, never, true, never>;
}
export declare class MandalaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MandalaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MandalaIcon, "glaze-mandala-icon", never, {}, {}, never, never, true, never>;
}
export declare class MarigoldIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MarigoldIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MarigoldIcon, "glaze-marigold-icon", never, {}, {}, never, never, true, never>;
}
export declare class MarshMarigoldIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MarshMarigoldIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MarshMarigoldIcon, "glaze-marsh-marigold-icon", never, {}, {}, never, never, true, never>;
}
export declare class MograIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MograIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MograIcon, "glaze-mogra-icon", never, {}, {}, never, never, true, never>;
}
export declare class OrchidIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<OrchidIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OrchidIcon, "glaze-orchid-icon", never, {}, {}, never, never, true, never>;
}
export declare class OxalisIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<OxalisIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OxalisIcon, "glaze-oxalis-icon", never, {}, {}, never, never, true, never>;
}
export declare class PansyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PansyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PansyIcon, "glaze-pansy-icon", never, {}, {}, never, never, true, never>;
}
export declare class PeonyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PeonyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PeonyIcon, "glaze-peony-icon", never, {}, {}, never, never, true, never>;
}
export declare class PeriwinkleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PeriwinkleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PeriwinkleIcon, "glaze-periwinkle-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhloxIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhloxIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhloxIcon, "glaze-phlox-icon", never, {}, {}, never, never, true, never>;
}
export declare class PinwheelBloomIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PinwheelBloomIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PinwheelBloomIcon, "glaze-pinwheel-bloom-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlumeriaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlumeriaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlumeriaIcon, "glaze-plumeria-icon", never, {}, {}, never, never, true, never>;
}
export declare class PoppyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PoppyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PoppyIcon, "glaze-poppy-icon", never, {}, {}, never, never, true, never>;
}
export declare class PrimroseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PrimroseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PrimroseIcon, "glaze-primrose-icon", never, {}, {}, never, never, true, never>;
}
export declare class RangoliIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RangoliIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RangoliIcon, "glaze-rangoli-icon", never, {}, {}, never, never, true, never>;
}
export declare class RanunculusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RanunculusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RanunculusIcon, "glaze-ranunculus-icon", never, {}, {}, never, never, true, never>;
}
export declare class SakuraIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SakuraIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SakuraIcon, "glaze-sakura-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShamrockIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShamrockIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShamrockIcon, "glaze-shamrock-icon", never, {}, {}, never, never, true, never>;
}
export declare class StarJasmineIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StarJasmineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StarJasmineIcon, "glaze-star-jasmine-icon", never, {}, {}, never, never, true, never>;
}
export declare class SunflowerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunflowerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunflowerIcon, "glaze-sunflower-icon", never, {}, {}, never, never, true, never>;
}
export declare class WaterlilyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WaterlilyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WaterlilyIcon, "glaze-waterlily-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZinniaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZinniaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZinniaIcon, "glaze-zinnia-icon", never, {}, {}, never, never, true, never>;
}
export declare class DaisyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DaisyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DaisyIcon, "glaze-daisy-icon", never, {}, {}, never, never, true, never>;
}
export declare class RoseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RoseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RoseIcon, "glaze-rose-icon", never, {}, {}, never, never, true, never>;
}
export declare class TulipIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TulipIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TulipIcon, "glaze-tulip-icon", never, {}, {}, never, never, true, never>;
}
export declare class DaffodilIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DaffodilIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DaffodilIcon, "glaze-daffodil-icon", never, {}, {}, never, never, true, never>;
}
export declare class AnemoneIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AnemoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AnemoneIcon, "glaze-anemone-icon", never, {}, {}, never, never, true, never>;
}
export declare class EdelweissIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EdelweissIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EdelweissIcon, "glaze-edelweiss-icon", never, {}, {}, never, never, true, never>;
}
export declare class PassionflowerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PassionflowerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PassionflowerIcon, "glaze-passionflower-icon", never, {}, {}, never, never, true, never>;
}
export declare class ProteaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ProteaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ProteaIcon, "glaze-protea-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClematisIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClematisIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClematisIcon, "glaze-clematis-icon", never, {}, {}, never, never, true, never>;
}
export declare class HydrangeaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HydrangeaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HydrangeaIcon, "glaze-hydrangea-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlliumIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlliumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlliumIcon, "glaze-allium-icon", never, {}, {}, never, never, true, never>;
}
export declare class MorningGloryIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MorningGloryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MorningGloryIcon, "glaze-morning-glory-icon", never, {}, {}, never, never, true, never>;
}
export declare class SnowdropIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SnowdropIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SnowdropIcon, "glaze-snowdrop-icon", never, {}, {}, never, never, true, never>;
}
export declare class LavenderIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LavenderIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LavenderIcon, "glaze-lavender-icon", never, {}, {}, never, never, true, never>;
}
export declare class AzaleaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AzaleaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AzaleaIcon, "glaze-azalea-icon", never, {}, {}, never, never, true, never>;
}
export declare class ParijatIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ParijatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ParijatIcon, "glaze-parijat-icon", never, {}, {}, never, never, true, never>;
}
export declare class KadambaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<KadambaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KadambaIcon, "glaze-kadamba-icon", never, {}, {}, never, never, true, never>;
}
export declare class ButtercupIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ButtercupIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ButtercupIcon, "glaze-buttercup-icon", never, {}, {}, never, never, true, never>;
}
export declare class BorageIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BorageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BorageIcon, "glaze-borage-icon", never, {}, {}, never, never, true, never>;
}
export declare class ThistleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ThistleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ThistleIcon, "glaze-thistle-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChevronLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChevronLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChevronLeftIcon, "glaze-chevron-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChevronUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChevronUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChevronUpIcon, "glaze-chevron-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChevronsLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChevronsLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChevronsLeftIcon, "glaze-chevrons-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChevronsRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChevronsRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChevronsRightIcon, "glaze-chevrons-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChevronsUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChevronsUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChevronsUpIcon, "glaze-chevrons-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChevronsDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChevronsDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChevronsDownIcon, "glaze-chevrons-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowDownLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowDownLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowDownLeftIcon, "glaze-arrow-down-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowDownRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowDownRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowDownRightIcon, "glaze-arrow-down-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowUpLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowUpLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowUpLeftIcon, "glaze-arrow-up-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowsLeftRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsLeftRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsLeftRightIcon, "glaze-arrows-left-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowsUpDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsUpDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsUpDownIcon, "glaze-arrows-up-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowsMoveIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsMoveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsMoveIcon, "glaze-arrows-move-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleArrowLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleArrowLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleArrowLeftIcon, "glaze-circle-arrow-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleArrowRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleArrowRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleArrowRightIcon, "glaze-circle-arrow-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleArrowUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleArrowUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleArrowUpIcon, "glaze-circle-arrow-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleArrowDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleArrowDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleArrowDownIcon, "glaze-circle-arrow-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class CornerDownLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CornerDownLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CornerDownLeftIcon, "glaze-corner-down-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class CornerDownRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CornerDownRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CornerDownRightIcon, "glaze-corner-down-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class CornerUpLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CornerUpLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CornerUpLeftIcon, "glaze-corner-up-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class CornerUpRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CornerUpRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CornerUpRightIcon, "glaze-corner-up-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowBarToDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowBarToDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowBarToDownIcon, "glaze-arrow-bar-to-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowBarToUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowBarToUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowBarToUpIcon, "glaze-arrow-bar-to-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowBarToLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowBarToLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowBarToLeftIcon, "glaze-arrow-bar-to-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowBarToRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowBarToRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowBarToRightIcon, "glaze-arrow-bar-to-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class MenuDeepIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MenuDeepIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MenuDeepIcon, "glaze-menu-deep-icon", never, {}, {}, never, never, true, never>;
}
export declare class DotsVerticalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DotsVerticalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DotsVerticalIcon, "glaze-dots-vertical-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleDotsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleDotsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleDotsIcon, "glaze-circle-dots-icon", never, {}, {}, never, never, true, never>;
}
export declare class GripHorizontalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GripHorizontalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GripHorizontalIcon, "glaze-grip-horizontal-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleChevronDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleChevronDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleChevronDownIcon, "glaze-circle-chevron-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleChevronUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleChevronUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleChevronUpIcon, "glaze-circle-chevron-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleChevronLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleChevronLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleChevronLeftIcon, "glaze-circle-chevron-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleChevronRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleChevronRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleChevronRightIcon, "glaze-circle-chevron-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class SwitchHorizontalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SwitchHorizontalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SwitchHorizontalIcon, "glaze-switch-horizontal-icon", never, {}, {}, never, never, true, never>;
}
export declare class SwitchVerticalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SwitchVerticalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SwitchVerticalIcon, "glaze-switch-vertical-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeHeartIcon, "glaze-home-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeCogIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeCogIcon, "glaze-home-cog-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomePlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomePlusIcon, "glaze-home-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeSearchIcon, "glaze-home-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeDollarIcon, "glaze-home-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeBoltIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeBoltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeBoltIcon, "glaze-home-bolt-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeCheckIcon, "glaze-home-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeShieldIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeShieldIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeShieldIcon, "glaze-home-shield-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeEditIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeEditIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeEditIcon, "glaze-home-edit-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeLinkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeLinkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeLinkIcon, "glaze-home-link-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeEcoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeEcoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeEcoIcon, "glaze-home-eco-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeXIcon, "glaze-home-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowLoopRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowLoopRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowLoopRightIcon, "glaze-arrow-loop-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowMergeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowMergeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowMergeIcon, "glaze-arrow-merge-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowForkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowForkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowForkIcon, "glaze-arrow-fork-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowsJoinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsJoinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsJoinIcon, "glaze-arrows-join-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowRampRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowRampRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowRampRightIcon, "glaze-arrow-ramp-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class DirectionSignIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DirectionSignIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DirectionSignIcon, "glaze-direction-sign-icon", never, {}, {}, never, never, true, never>;
}
export declare class RoadSignIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RoadSignIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RoadSignIcon, "glaze-road-sign-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapPinMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinMinusIcon, "glaze-map-pin-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapPinXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinXIcon, "glaze-map-pin-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapPinSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinSearchIcon, "glaze-map-pin-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapPinStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinStarIcon, "glaze-map-pin-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapPinShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinShareIcon, "glaze-map-pin-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapPinQuestionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinQuestionIcon, "glaze-map-pin-question-icon", never, {}, {}, never, never, true, never>;
}
export declare class NorthStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<NorthStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NorthStarIcon, "glaze-north-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class MapPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPlusIcon, "glaze-map-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class RouteXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RouteXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RouteXIcon, "glaze-route-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class WorldWwwIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldWwwIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldWwwIcon, "glaze-world-www-icon", never, {}, {}, never, never, true, never>;
}
export declare class WorldSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldSearchIcon, "glaze-world-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class WorldShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldShareIcon, "glaze-world-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class WorldOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldOffIcon, "glaze-world-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class WorldCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldCheckIcon, "glaze-world-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class WorldCodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldCodeIcon, "glaze-world-code-icon", never, {}, {}, never, never, true, never>;
}
export declare class WorldUploadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldUploadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldUploadIcon, "glaze-world-upload-icon", never, {}, {}, never, never, true, never>;
}
export declare class WorldDownloadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldDownloadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldDownloadIcon, "glaze-world-download-icon", never, {}, {}, never, never, true, never>;
}
export declare class WorldLatitudeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldLatitudeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldLatitudeIcon, "glaze-world-latitude-icon", never, {}, {}, never, never, true, never>;
}
export declare class EditIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EditIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EditIcon, "glaze-edit-icon", never, {}, {}, never, never, true, never>;
}
export declare class EditCircleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EditCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EditCircleIcon, "glaze-edit-circle-icon", never, {}, {}, never, never, true, never>;
}
export declare class BackspaceIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BackspaceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BackspaceIcon, "glaze-backspace-icon", never, {}, {}, never, never, true, never>;
}
export declare class CursorTextIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CursorTextIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CursorTextIcon, "glaze-cursor-text-icon", never, {}, {}, never, never, true, never>;
}
export declare class PointerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PointerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PointerIcon, "glaze-pointer-icon", never, {}, {}, never, never, true, never>;
}
export declare class HandGrabIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HandGrabIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HandGrabIcon, "glaze-hand-grab-icon", never, {}, {}, never, never, true, never>;
}
export declare class SquarePlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SquarePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SquarePlusIcon, "glaze-square-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class SquareMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SquareMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SquareMinusIcon, "glaze-square-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleIcon, "glaze-circle-icon", never, {}, {}, never, never, true, never>;
}
export declare class SquareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SquareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SquareIcon, "glaze-square-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleDotIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleDotIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleDotIcon, "glaze-circle-dot-icon", never, {}, {}, never, never, true, never>;
}
export declare class ForbidIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ForbidIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ForbidIcon, "glaze-forbid-icon", never, {}, {}, never, never, true, never>;
}
export declare class Forbid2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Forbid2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Forbid2Icon, "glaze-forbid-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class FilterOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilterOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilterOffIcon, "glaze-filter-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class FilterPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilterPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilterPlusIcon, "glaze-filter-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class FilterXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilterXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilterXIcon, "glaze-filter-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class FilterHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilterHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilterHeartIcon, "glaze-filter-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class FilterStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilterStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilterStarIcon, "glaze-filter-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class SelectIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SelectIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SelectIcon, "glaze-select-icon", never, {}, {}, never, never, true, never>;
}
export declare class FormsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FormsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FormsIcon, "glaze-forms-icon", never, {}, {}, never, never, true, never>;
}
export declare class InputSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<InputSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InputSearchIcon, "glaze-input-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class InputCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<InputCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InputCheckIcon, "glaze-input-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class Columns2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Columns2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Columns2Icon, "glaze-columns-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class Columns3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Columns3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Columns3Icon, "glaze-columns-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutIcon, "glaze-layout-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutSidebarRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutSidebarRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutSidebarRightIcon, "glaze-layout-sidebar-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutSidebarLeftCollapseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutSidebarLeftCollapseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutSidebarLeftCollapseIcon, "glaze-layout-sidebar-left-collapse-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutSidebarLeftExpandIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutSidebarLeftExpandIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutSidebarLeftExpandIcon, "glaze-layout-sidebar-left-expand-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutSidebarRightCollapseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutSidebarRightCollapseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutSidebarRightCollapseIcon, "glaze-layout-sidebar-right-collapse-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutSidebarRightExpandIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutSidebarRightExpandIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutSidebarRightExpandIcon, "glaze-layout-sidebar-right-expand-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutNavbarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutNavbarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutNavbarIcon, "glaze-layout-navbar-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutBottombarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutBottombarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutBottombarIcon, "glaze-layout-bottombar-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutColumnsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutColumnsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutColumnsIcon, "glaze-layout-columns-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutRowsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutRowsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutRowsIcon, "glaze-layout-rows-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutKanbanIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutKanbanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutKanbanIcon, "glaze-layout-kanban-icon", never, {}, {}, never, never, true, never>;
}
export declare class SeparatorVerticalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SeparatorVerticalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SeparatorVerticalIcon, "glaze-separator-vertical-icon", never, {}, {}, never, never, true, never>;
}
export declare class SeparatorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SeparatorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SeparatorIcon, "glaze-separator-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlaceholderIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlaceholderIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlaceholderIcon, "glaze-placeholder-icon", never, {}, {}, never, never, true, never>;
}
export declare class AsteriskIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AsteriskIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AsteriskIcon, "glaze-asterisk-icon", never, {}, {}, never, never, true, never>;
}
export declare class QuestionMarkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<QuestionMarkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<QuestionMarkIcon, "glaze-question-mark-icon", never, {}, {}, never, never, true, never>;
}
export declare class ExclamationMarkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ExclamationMarkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ExclamationMarkIcon, "glaze-exclamation-mark-icon", never, {}, {}, never, never, true, never>;
}
export declare class EqualIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EqualIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EqualIcon, "glaze-equal-icon", never, {}, {}, never, never, true, never>;
}
export declare class DivideIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DivideIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DivideIcon, "glaze-divide-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlusMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlusMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlusMinusIcon, "glaze-plus-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class SlashIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SlashIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SlashIcon, "glaze-slash-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReloadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReloadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReloadIcon, "glaze-reload-icon", never, {}, {}, never, never, true, never>;
}
export declare class Rotate2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Rotate2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Rotate2Icon, "glaze-rotate-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class RotateClockwiseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RotateClockwiseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RotateClockwiseIcon, "glaze-rotate-clockwise-icon", never, {}, {}, never, never, true, never>;
}
export declare class HistoryToggleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HistoryToggleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HistoryToggleIcon, "glaze-history-toggle-icon", never, {}, {}, never, never, true, never>;
}
export declare class FlipVerticalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FlipVerticalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlipVerticalIcon, "glaze-flip-vertical-icon", never, {}, {}, never, never, true, never>;
}
export declare class ResizeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ResizeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ResizeIcon, "glaze-resize-icon", never, {}, {}, never, never, true, never>;
}
export declare class AspectRatioIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AspectRatioIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AspectRatioIcon, "glaze-aspect-ratio-icon", never, {}, {}, never, never, true, never>;
}
export declare class CrosshairIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CrosshairIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CrosshairIcon, "glaze-crosshair-icon", never, {}, {}, never, never, true, never>;
}
export declare class TargetArrowIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TargetArrowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TargetArrowIcon, "glaze-target-arrow-icon", never, {}, {}, never, never, true, never>;
}
export declare class BulbOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BulbOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BulbOffIcon, "glaze-bulb-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class Loader3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Loader3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Loader3Icon, "glaze-loader-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleDashedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleDashedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleDashedIcon, "glaze-circle-dashed-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZoomCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZoomCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZoomCheckIcon, "glaze-zoom-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZoomQuestionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZoomQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZoomQuestionIcon, "glaze-zoom-question-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZoomCancelIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZoomCancelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZoomCancelIcon, "glaze-zoom-cancel-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZoomCodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZoomCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZoomCodeIcon, "glaze-zoom-code-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZoomScanIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZoomScanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZoomScanIcon, "glaze-zoom-scan-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleNumber5Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleNumber5Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleNumber5Icon, "glaze-circle-number-5-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleNumber6Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleNumber6Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleNumber6Icon, "glaze-circle-number-6-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleNumber7Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleNumber7Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleNumber7Icon, "glaze-circle-number-7-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleNumber8Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleNumber8Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleNumber8Icon, "glaze-circle-number-8-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleNumber9Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleNumber9Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleNumber9Icon, "glaze-circle-number-9-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleNumber0Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleNumber0Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleNumber0Icon, "glaze-circle-number-0-icon", never, {}, {}, never, never, true, never>;
}
export declare class SquareAsteriskIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SquareAsteriskIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SquareAsteriskIcon, "glaze-square-asterisk-icon", never, {}, {}, never, never, true, never>;
}
export declare class ExposurePlus1Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ExposurePlus1Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ExposurePlus1Icon, "glaze-exposure-plus-1-icon", never, {}, {}, never, never, true, never>;
}
export declare class NewSectionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<NewSectionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NewSectionIcon, "glaze-new-section-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClearAllIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClearAllIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClearAllIcon, "glaze-clear-all-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReplaceIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReplaceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReplaceIcon, "glaze-replace-icon", never, {}, {}, never, never, true, never>;
}
export declare class TrashXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrashXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrashXIcon, "glaze-trash-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class TrashOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrashOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrashOffIcon, "glaze-trash-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class StarOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StarOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StarOffIcon, "glaze-star-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeartOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartOffIcon, "glaze-heart-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class InfinityOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<InfinityOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InfinityOffIcon, "glaze-infinity-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class TooltipIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TooltipIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TooltipIcon, "glaze-tooltip-icon", never, {}, {}, never, never, true, never>;
}
export declare class CarouselHorizontalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CarouselHorizontalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CarouselHorizontalIcon, "glaze-carousel-horizontal-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceFloppyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceFloppyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceFloppyIcon, "glaze-device-floppy-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileMinusIcon, "glaze-file-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileAlertIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileAlertIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileAlertIcon, "glaze-file-alert-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileInfoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileInfoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileInfoIcon, "glaze-file-info-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTimeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTimeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTimeIcon, "glaze-file-time-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileExportIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileExportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileExportIcon, "glaze-file-export-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileImportIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileImportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileImportIcon, "glaze-file-import-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileCode2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileCode2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileCode2Icon, "glaze-file-code-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileDatabaseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileDatabaseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileDatabaseIcon, "glaze-file-database-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileDigitIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileDigitIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileDigitIcon, "glaze-file-digit-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileLikeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileLikeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileLikeIcon, "glaze-file-like-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileSymlinkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileSymlinkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileSymlinkIcon, "glaze-file-symlink-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileWordIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileWordIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileWordIcon, "glaze-file-word-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileCvIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileCvIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileCvIcon, "glaze-file-cv-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileDescriptionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileDescriptionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileDescriptionIcon, "glaze-file-description-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileBrokenIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileBrokenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileBrokenIcon, "glaze-file-broken-icon", never, {}, {}, never, never, true, never>;
}
export declare class FilePhoneIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilePhoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilePhoneIcon, "glaze-file-phone-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileRssIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileRssIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileRssIcon, "glaze-file-rss-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileSignalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileSignalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileSignalIcon, "glaze-file-signal-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileStackIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileStackIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileStackIcon, "glaze-file-stack-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeHtmlIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeHtmlIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeHtmlIcon, "glaze-file-type-html-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeCssIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeCssIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeCssIcon, "glaze-file-type-css-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeTsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeTsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeTsIcon, "glaze-file-type-ts-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeTsxIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeTsxIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeTsxIcon, "glaze-file-type-tsx-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeSqlIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeSqlIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeSqlIcon, "glaze-file-type-sql-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeTxtIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeTxtIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeTxtIcon, "glaze-file-type-txt-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeXmlIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeXmlIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeXmlIcon, "glaze-file-type-xml-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeZipIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeZipIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeZipIcon, "glaze-file-type-zip-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypePhpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypePhpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypePhpIcon, "glaze-file-type-php-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeVueIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeVueIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeVueIcon, "glaze-file-type-vue-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeXlsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeXlsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeXlsIcon, "glaze-file-type-xls-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileTypeDocxIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeDocxIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeDocxIcon, "glaze-file-type-docx-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderMinusIcon, "glaze-folder-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderCheckIcon, "glaze-folder-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderHeartIcon, "glaze-folder-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderCodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderCodeIcon, "glaze-folder-code-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderBoltIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderBoltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderBoltIcon, "glaze-folder-bolt-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderDollarIcon, "glaze-folder-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderExclamationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderExclamationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderExclamationIcon, "glaze-folder-exclamation-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderQuestionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderQuestionIcon, "glaze-folder-question-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderDownIcon, "glaze-folder-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderPinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderPinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderPinIcon, "glaze-folder-pin-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderRootIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderRootIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderRootIcon, "glaze-folder-root-icon", never, {}, {}, never, never, true, never>;
}
export declare class FolderSymlinkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderSymlinkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderSymlinkIcon, "glaze-folder-symlink-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClipboardPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClipboardPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClipboardPlusIcon, "glaze-clipboard-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClipboardXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClipboardXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClipboardXIcon, "glaze-clipboard-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClipboardDataIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClipboardDataIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClipboardDataIcon, "glaze-clipboard-data-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClipboardHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClipboardHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClipboardHeartIcon, "glaze-clipboard-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClipboardSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClipboardSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClipboardSearchIcon, "glaze-clipboard-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class CopyCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CopyCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CopyCheckIcon, "glaze-copy-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class CopyPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CopyPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CopyPlusIcon, "glaze-copy-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class CopyXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CopyXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CopyXIcon, "glaze-copy-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class NoteIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<NoteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NoteIcon, "glaze-note-icon", never, {}, {}, never, never, true, never>;
}
export declare class BookmarkOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookmarkOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookmarkOffIcon, "glaze-bookmark-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class BookmarkMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookmarkMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookmarkMinusIcon, "glaze-bookmark-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class BookmarkEditIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookmarkEditIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookmarkEditIcon, "glaze-bookmark-edit-icon", never, {}, {}, never, never, true, never>;
}
export declare class BookmarkQuestionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookmarkQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookmarkQuestionIcon, "glaze-bookmark-question-icon", never, {}, {}, never, never, true, never>;
}
export declare class LibraryIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LibraryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LibraryIcon, "glaze-library-icon", never, {}, {}, never, never, true, never>;
}
export declare class LibraryPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LibraryPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LibraryPlusIcon, "glaze-library-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class LibraryPhotoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LibraryPhotoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LibraryPhotoIcon, "glaze-library-photo-icon", never, {}, {}, never, never, true, never>;
}
export declare class BoxMultipleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoxMultipleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoxMultipleIcon, "glaze-box-multiple-icon", never, {}, {}, never, never, true, never>;
}
export declare class SignatureIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SignatureIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SignatureIcon, "glaze-signature-icon", never, {}, {}, never, never, true, never>;
}
export declare class WritingSignIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WritingSignIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WritingSignIcon, "glaze-writing-sign-icon", never, {}, {}, never, never, true, never>;
}
export declare class RubberStampIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RubberStampIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RubberStampIcon, "glaze-rubber-stamp-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZipIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZipIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZipIcon, "glaze-zip-icon", never, {}, {}, never, never, true, never>;
}
export declare class Message2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Message2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Message2Icon, "glaze-message-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageCheckIcon, "glaze-message-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageXIcon, "glaze-message-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageShareIcon, "glaze-message-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageStarIcon, "glaze-message-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageSearchIcon, "glaze-message-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageCodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageCodeIcon, "glaze-message-code-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageUserIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageUserIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageUserIcon, "glaze-message-user-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageBoltIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageBoltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageBoltIcon, "glaze-message-bolt-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageDollarIcon, "glaze-message-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessagePinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessagePinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessagePinIcon, "glaze-message-pin-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageMinusIcon, "glaze-message-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageLanguageIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageLanguageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageLanguageIcon, "glaze-message-language-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageCircleQuestionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageCircleQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageCircleQuestionIcon, "glaze-message-circle-question-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageCircleHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageCircleHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageCircleHeartIcon, "glaze-message-circle-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageCirclePlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageCirclePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageCirclePlusIcon, "glaze-message-circle-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class MessageCircleCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageCircleCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageCircleCheckIcon, "glaze-message-circle-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailXIcon, "glaze-mail-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailSearchIcon, "glaze-mail-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailStarIcon, "glaze-mail-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailHeartIcon, "glaze-mail-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailOffIcon, "glaze-mail-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailExclamationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailExclamationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailExclamationIcon, "glaze-mail-exclamation-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailDownIcon, "glaze-mail-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailFastIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailFastIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailFastIcon, "glaze-mail-fast-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailQuestionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailQuestionIcon, "glaze-mail-question-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailPauseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailPauseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailPauseIcon, "glaze-mail-pause-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailAiIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailAiIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailAiIcon, "glaze-mail-ai-icon", never, {}, {}, never, never, true, never>;
}
export declare class MailboxIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailboxIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailboxIcon, "glaze-mailbox-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhonePlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhonePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhonePlusIcon, "glaze-phone-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhoneCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhoneCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhoneCheckIcon, "glaze-phone-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhoneXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhoneXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhoneXIcon, "glaze-phone-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhonePauseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhonePauseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhonePauseIcon, "glaze-phone-pause-icon", never, {}, {}, never, never, true, never>;
}
export declare class VoicemailIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VoicemailIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VoicemailIcon, "glaze-voicemail-icon", never, {}, {}, never, never, true, never>;
}
export declare class Share2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Share2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Share2Icon, "glaze-share-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class Share3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Share3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Share3Icon, "glaze-share-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class BubbleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BubbleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BubbleIcon, "glaze-bubble-icon", never, {}, {}, never, never, true, never>;
}
export declare class BubbleTextIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BubbleTextIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BubbleTextIcon, "glaze-bubble-text-icon", never, {}, {}, never, never, true, never>;
}
export declare class SocialIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SocialIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SocialIcon, "glaze-social-icon", never, {}, {}, never, never, true, never>;
}
export declare class AffiliateIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AffiliateIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AffiliateIcon, "glaze-affiliate-icon", never, {}, {}, never, never, true, never>;
}
export declare class Send2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Send2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Send2Icon, "glaze-send-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class PresentationOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PresentationOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PresentationOffIcon, "glaze-presentation-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserSearchIcon, "glaze-user-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserUpIcon, "glaze-user-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserDownIcon, "glaze-user-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserShareIcon, "glaze-user-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserBoltIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserBoltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserBoltIcon, "glaze-user-bolt-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserCodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserCodeIcon, "glaze-user-code-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserDollarIcon, "glaze-user-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserExclamationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserExclamationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserExclamationIcon, "glaze-user-exclamation-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserOffIcon, "glaze-user-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserPinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserPinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserPinIcon, "glaze-user-pin-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserScreenIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserScreenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserScreenIcon, "glaze-user-screen-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserSquareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserSquareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserSquareIcon, "glaze-user-square-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserPentagonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserPentagonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserPentagonIcon, "glaze-user-pentagon-icon", never, {}, {}, never, never, true, never>;
}
export declare class FriendsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FriendsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FriendsIcon, "glaze-friends-icon", never, {}, {}, never, never, true, never>;
}
export declare class ManIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ManIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ManIcon, "glaze-man-icon", never, {}, {}, never, never, true, never>;
}
export declare class WomanIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WomanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WomanIcon, "glaze-woman-icon", never, {}, {}, never, never, true, never>;
}
export declare class ElderlyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ElderlyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ElderlyIcon, "glaze-elderly-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodKidIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodKidIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodKidIcon, "glaze-mood-kid-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodNerdIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodNerdIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodNerdIcon, "glaze-mood-nerd-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodTongueIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodTongueIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodTongueIcon, "glaze-mood-tongue-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodCrazyHappyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodCrazyHappyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodCrazyHappyIcon, "glaze-mood-crazy-happy-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodPuzzledIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodPuzzledIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodPuzzledIcon, "glaze-mood-puzzled-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodSickIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodSickIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodSickIcon, "glaze-mood-sick-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodSilenceIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodSilenceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodSilenceIcon, "glaze-mood-silence-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodUnamusedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodUnamusedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodUnamusedIcon, "glaze-mood-unamused-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodSingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodSingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodSingIcon, "glaze-mood-sing-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodSearchIcon, "glaze-mood-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodCheckIcon, "glaze-mood-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoodXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodXIcon, "glaze-mood-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeartsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartsIcon, "glaze-hearts-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoustacheIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoustacheIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoustacheIcon, "glaze-moustache-icon", never, {}, {}, never, never, true, never>;
}
export declare class GenderMaleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GenderMaleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GenderMaleIcon, "glaze-gender-male-icon", never, {}, {}, never, never, true, never>;
}
export declare class GenderFemaleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GenderFemaleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GenderFemaleIcon, "glaze-gender-female-icon", never, {}, {}, never, never, true, never>;
}
export declare class GenderTransgenderIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GenderTransgenderIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GenderTransgenderIcon, "glaze-gender-transgender-icon", never, {}, {}, never, never, true, never>;
}
export declare class HandLittleFingerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HandLittleFingerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HandLittleFingerIcon, "glaze-hand-little-finger-icon", never, {}, {}, never, never, true, never>;
}
export declare class HandTwoFingersIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HandTwoFingersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HandTwoFingersIcon, "glaze-hand-two-fingers-icon", never, {}, {}, never, never, true, never>;
}
export declare class HandThreeFingersIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HandThreeFingersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HandThreeFingersIcon, "glaze-hand-three-fingers-icon", never, {}, {}, never, never, true, never>;
}
export declare class HandRingFingerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HandRingFingerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HandRingFingerIcon, "glaze-hand-ring-finger-icon", never, {}, {}, never, never, true, never>;
}
export declare class PrayIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PrayIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PrayIcon, "glaze-pray-icon", never, {}, {}, never, never, true, never>;
}
export declare class EmpathizeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EmpathizeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EmpathizeIcon, "glaze-empathize-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarPlusIcon, "glaze-calendar-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarMinusIcon, "glaze-calendar-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarXIcon, "glaze-calendar-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarCheckIcon, "glaze-calendar-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarSearchIcon, "glaze-calendar-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarStarIcon, "glaze-calendar-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarUserIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarUserIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarUserIcon, "glaze-calendar-user-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarWeekIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarWeekIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarWeekIcon, "glaze-calendar-week-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarMonthIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarMonthIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarMonthIcon, "glaze-calendar-month-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarRepeatIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarRepeatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarRepeatIcon, "glaze-calendar-repeat-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarShareIcon, "glaze-calendar-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarUpIcon, "glaze-calendar-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarDownIcon, "glaze-calendar-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarClockIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarClockIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarClockIcon, "glaze-calendar-clock-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarStatsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarStatsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarStatsIcon, "glaze-calendar-stats-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarExclamationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarExclamationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarExclamationIcon, "glaze-calendar-exclamation-icon", never, {}, {}, never, never, true, never>;
}
export declare class CalendarQuestionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarQuestionIcon, "glaze-calendar-question-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClockPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockPlusIcon, "glaze-clock-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClockCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockCheckIcon, "glaze-clock-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClockXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockXIcon, "glaze-clock-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClockEditIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockEditIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockEditIcon, "glaze-clock-edit-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClockPlayIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockPlayIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockPlayIcon, "glaze-clock-play-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClockStopIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockStopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockStopIcon, "glaze-clock-stop-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClockDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockDollarIcon, "glaze-clock-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClockUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockUpIcon, "glaze-clock-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClockDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockDownIcon, "glaze-clock-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClockSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockSearchIcon, "glaze-clock-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class Clock24Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Clock24Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Clock24Icon, "glaze-clock-24-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClockExclamationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockExclamationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockExclamationIcon, "glaze-clock-exclamation-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlarmPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlarmPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlarmPlusIcon, "glaze-alarm-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlarmMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlarmMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlarmMinusIcon, "glaze-alarm-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlarmOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlarmOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlarmOffIcon, "glaze-alarm-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class HourglassHighIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HourglassHighIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HourglassHighIcon, "glaze-hourglass-high-icon", never, {}, {}, never, never, true, never>;
}
export declare class HourglassLowIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HourglassLowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HourglassLowIcon, "glaze-hourglass-low-icon", never, {}, {}, never, never, true, never>;
}
export declare class HourglassEmptyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HourglassEmptyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HourglassEmptyIcon, "glaze-hourglass-empty-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellMinusIcon, "glaze-bell-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellHeartIcon, "glaze-bell-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellStarIcon, "glaze-bell-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellQuestionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellQuestionIcon, "glaze-bell-question-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellExclamationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellExclamationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellExclamationIcon, "glaze-bell-exclamation-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellPauseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellPauseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellPauseIcon, "glaze-bell-pause-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellSnoozeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellSnoozeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellSnoozeIcon, "glaze-bell-snooze-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellDollarIcon, "glaze-bell-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlertHexagonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlertHexagonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlertHexagonIcon, "glaze-alert-hexagon-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlertSquareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlertSquareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlertSquareIcon, "glaze-alert-square-icon", never, {}, {}, never, never, true, never>;
}
export declare class UrgentIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UrgentIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UrgentIcon, "glaze-urgent-icon", never, {}, {}, never, never, true, never>;
}
export declare class SosIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SosIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SosIcon, "glaze-sos-icon", never, {}, {}, never, never, true, never>;
}
export declare class ProgressCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ProgressCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ProgressCheckIcon, "glaze-progress-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class ProgressXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ProgressXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ProgressXIcon, "glaze-progress-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class ProgressDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ProgressDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ProgressDownIcon, "glaze-progress-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingCartMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingCartMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingCartMinusIcon, "glaze-shopping-cart-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingCartSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingCartSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingCartSearchIcon, "glaze-shopping-cart-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingCartHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingCartHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingCartHeartIcon, "glaze-shopping-cart-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingCartDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingCartDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingCartDollarIcon, "glaze-shopping-cart-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingCartShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingCartShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingCartShareIcon, "glaze-shopping-cart-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingBagPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingBagPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingBagPlusIcon, "glaze-shopping-bag-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingBagXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingBagXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingBagXIcon, "glaze-shopping-bag-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingBagHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingBagHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingBagHeartIcon, "glaze-shopping-bag-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingBagDiscountIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingBagDiscountIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingBagDiscountIcon, "glaze-shopping-bag-discount-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShoppingBagSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingBagSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingBagSearchIcon, "glaze-shopping-bag-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class BasketPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BasketPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BasketPlusIcon, "glaze-basket-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class BasketXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BasketXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BasketXIcon, "glaze-basket-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class BasketHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BasketHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BasketHeartIcon, "glaze-basket-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class BasketMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BasketMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BasketMinusIcon, "glaze-basket-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class TruckLoadingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TruckLoadingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TruckLoadingIcon, "glaze-truck-loading-icon", never, {}, {}, never, never, true, never>;
}
export declare class TagPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TagPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TagPlusIcon, "glaze-tag-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class TagMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TagMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TagMinusIcon, "glaze-tag-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class TagOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TagOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TagOffIcon, "glaze-tag-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class DiscountOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DiscountOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DiscountOffIcon, "glaze-discount-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingFactoryIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingFactoryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingFactoryIcon, "glaze-building-factory-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingFactory2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingFactory2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingFactory2Icon, "glaze-building-factory-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class GardenCartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GardenCartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GardenCartIcon, "glaze-garden-cart-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShirtSportIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShirtSportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShirtSportIcon, "glaze-shirt-sport-icon", never, {}, {}, never, never, true, never>;
}
export declare class JacketIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<JacketIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<JacketIcon, "glaze-jacket-icon", never, {}, {}, never, never, true, never>;
}
export declare class ForkliftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ForkliftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ForkliftIcon, "glaze-forklift-icon", never, {}, {}, never, never, true, never>;
}
export declare class CraneIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CraneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CraneIcon, "glaze-crane-icon", never, {}, {}, never, never, true, never>;
}
export declare class PerfumeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PerfumeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PerfumeIcon, "glaze-perfume-icon", never, {}, {}, never, never, true, never>;
}
export declare class TaxIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TaxIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaxIcon, "glaze-tax-icon", never, {}, {}, never, never, true, never>;
}
export declare class PremiumRightsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PremiumRightsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PremiumRightsIcon, "glaze-premium-rights-icon", never, {}, {}, never, never, true, never>;
}
export declare class CopyrightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CopyrightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CopyrightIcon, "glaze-copyright-icon", never, {}, {}, never, never, true, never>;
}
export declare class RegisteredIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RegisteredIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RegisteredIcon, "glaze-registered-icon", never, {}, {}, never, never, true, never>;
}
export declare class TrademarkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrademarkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrademarkIcon, "glaze-trademark-icon", never, {}, {}, never, never, true, never>;
}
export declare class CreativeCommonsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CreativeCommonsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CreativeCommonsIcon, "glaze-creative-commons-icon", never, {}, {}, never, never, true, never>;
}
export declare class VersionsOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VersionsOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VersionsOffIcon, "glaze-versions-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class BarcodeOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BarcodeOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BarcodeOffIcon, "glaze-barcode-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyIcon, "glaze-currency-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyCentIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyCentIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyCentIcon, "glaze-currency-cent-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyWonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyWonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyWonIcon, "glaze-currency-won-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyLiraIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyLiraIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyLiraIcon, "glaze-currency-lira-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyRealIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyRealIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyRealIcon, "glaze-currency-real-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyRubelIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyRubelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyRubelIcon, "glaze-currency-rubel-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyDirhamIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyDirhamIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyDirhamIcon, "glaze-currency-dirham-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyRiyalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyRiyalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyRiyalIcon, "glaze-currency-riyal-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyNairaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyNairaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyNairaIcon, "glaze-currency-naira-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyDongIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyDongIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyDongIcon, "glaze-currency-dong-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyKroneSwedishIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyKroneSwedishIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyKroneSwedishIcon, "glaze-currency-krone-swedish-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyBahtIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyBahtIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyBahtIcon, "glaze-currency-baht-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyShekelIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyShekelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyShekelIcon, "glaze-currency-shekel-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyPesoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyPesoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyPesoIcon, "glaze-currency-peso-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyLitecoinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyLitecoinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyLitecoinIcon, "glaze-currency-litecoin-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyDogecoinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyDogecoinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyDogecoinIcon, "glaze-currency-dogecoin-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencySolanaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencySolanaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencySolanaIcon, "glaze-currency-solana-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurrencyFrankIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyFrankIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyFrankIcon, "glaze-currency-frank-icon", never, {}, {}, never, never, true, never>;
}
export declare class CoinOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoinOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoinOffIcon, "glaze-coin-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class CreditCardOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CreditCardOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CreditCardOffIcon, "glaze-credit-card-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReceiptDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReceiptDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReceiptDollarIcon, "glaze-receipt-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReceiptEuroIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReceiptEuroIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReceiptEuroIcon, "glaze-receipt-euro-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReceiptPoundIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReceiptPoundIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReceiptPoundIcon, "glaze-receipt-pound-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReceiptYenIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReceiptYenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReceiptYenIcon, "glaze-receipt-yen-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReceiptRupeeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReceiptRupeeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReceiptRupeeIcon, "glaze-receipt-rupee-icon", never, {}, {}, never, never, true, never>;
}
export declare class ExchangeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ExchangeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ExchangeIcon, "glaze-exchange-icon", never, {}, {}, never, never, true, never>;
}
export declare class WorldDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldDollarIcon, "glaze-world-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class GraphIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GraphIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GraphIcon, "glaze-graph-icon", never, {}, {}, never, never, true, never>;
}
export declare class Percentage25Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Percentage25Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Percentage25Icon, "glaze-percentage-25-icon", never, {}, {}, never, never, true, never>;
}
export declare class Percentage50Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Percentage50Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Percentage50Icon, "glaze-percentage-50-icon", never, {}, {}, never, never, true, never>;
}
export declare class Percentage75Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Percentage75Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Percentage75Icon, "glaze-percentage-75-icon", never, {}, {}, never, never, true, never>;
}
export declare class Percentage100Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Percentage100Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Percentage100Icon, "glaze-percentage-100-icon", never, {}, {}, never, never, true, never>;
}
export declare class CashEditIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CashEditIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CashEditIcon, "glaze-cash-edit-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoXIcon, "glaze-photo-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoCheckIcon, "glaze-photo-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoDownIcon, "glaze-photo-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoUpIcon, "glaze-photo-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoMinusIcon, "glaze-photo-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoStarIcon, "glaze-photo-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoVideoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoVideoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoVideoIcon, "glaze-photo-video-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoAiIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoAiIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoAiIcon, "glaze-photo-ai-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoScanIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoScanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoScanIcon, "glaze-photo-scan-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhotoShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoShareIcon, "glaze-photo-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class CameraOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CameraOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CameraOffIcon, "glaze-camera-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class CameraCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CameraCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CameraCheckIcon, "glaze-camera-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class CameraXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CameraXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CameraXIcon, "glaze-camera-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class CameraStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CameraStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CameraStarIcon, "glaze-camera-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class CameraHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CameraHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CameraHeartIcon, "glaze-camera-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class CameraSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CameraSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CameraSearchIcon, "glaze-camera-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class CameraSelfieIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CameraSelfieIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CameraSelfieIcon, "glaze-camera-selfie-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceCctvIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceCctvIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceCctvIcon, "glaze-device-cctv-icon", never, {}, {}, never, never, true, never>;
}
export declare class MasksTheaterIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MasksTheaterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MasksTheaterIcon, "glaze-masks-theater-icon", never, {}, {}, never, never, true, never>;
}
export declare class PianoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PianoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PianoIcon, "glaze-piano-icon", never, {}, {}, never, never, true, never>;
}
export declare class GuitarPickIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GuitarPickIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GuitarPickIcon, "glaze-guitar-pick-icon", never, {}, {}, never, never, true, never>;
}
export declare class MetronomeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MetronomeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MetronomeIcon, "glaze-metronome-icon", never, {}, {}, never, never, true, never>;
}
export declare class MusicPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MusicPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MusicPlusIcon, "glaze-music-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class MusicHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MusicHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MusicHeartIcon, "glaze-music-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class MusicSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MusicSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MusicSearchIcon, "glaze-music-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class MusicOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MusicOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MusicOffIcon, "glaze-music-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class RadioOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RadioOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RadioOffIcon, "glaze-radio-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeadphonesOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeadphonesOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeadphonesOffIcon, "glaze-headphones-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class BadgeHdIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BadgeHdIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BadgeHdIcon, "glaze-badge-hd-icon", never, {}, {}, never, never, true, never>;
}
export declare class Badge4kIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Badge4kIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Badge4kIcon, "glaze-badge-4k-icon", never, {}, {}, never, never, true, never>;
}
export declare class BadgeAdIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BadgeAdIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BadgeAdIcon, "glaze-badge-ad-icon", never, {}, {}, never, never, true, never>;
}
export declare class BadgeVrIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BadgeVrIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BadgeVrIcon, "glaze-badge-vr-icon", never, {}, {}, never, never, true, never>;
}
export declare class RepeatOnceIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RepeatOnceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RepeatOnceIcon, "glaze-repeat-once-icon", never, {}, {}, never, never, true, never>;
}
export declare class RepeatOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RepeatOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RepeatOffIcon, "glaze-repeat-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlaylistXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlaylistXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlaylistXIcon, "glaze-playlist-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class MovieOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MovieOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MovieOffIcon, "glaze-movie-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class PolaroidIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PolaroidIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PolaroidIcon, "glaze-polaroid-icon", never, {}, {}, never, never, true, never>;
}
export declare class LivePhotoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LivePhotoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LivePhotoIcon, "glaze-live-photo-icon", never, {}, {}, never, never, true, never>;
}
export declare class ScreenShareOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScreenShareOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScreenShareOffIcon, "glaze-screen-share-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class RewindBackward5Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RewindBackward5Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RewindBackward5Icon, "glaze-rewind-backward-5-icon", never, {}, {}, never, never, true, never>;
}
export declare class RewindForward5Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RewindForward5Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RewindForward5Icon, "glaze-rewind-forward-5-icon", never, {}, {}, never, never, true, never>;
}
export declare class RewindBackward30Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RewindBackward30Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RewindBackward30Icon, "glaze-rewind-backward-30-icon", never, {}, {}, never, never, true, never>;
}
export declare class RewindForward30Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RewindForward30Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RewindForward30Icon, "glaze-rewind-forward-30-icon", never, {}, {}, never, never, true, never>;
}
export declare class VideoMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VideoMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VideoMinusIcon, "glaze-video-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceDesktopAnalyticsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceDesktopAnalyticsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceDesktopAnalyticsIcon, "glaze-device-desktop-analytics-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceDesktopCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceDesktopCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceDesktopCheckIcon, "glaze-device-desktop-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceDesktopOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceDesktopOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceDesktopOffIcon, "glaze-device-desktop-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceDesktopPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceDesktopPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceDesktopPlusIcon, "glaze-device-desktop-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceDesktopSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceDesktopSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceDesktopSearchIcon, "glaze-device-desktop-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceDesktopShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceDesktopShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceDesktopShareIcon, "glaze-device-desktop-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceDesktopUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceDesktopUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceDesktopUpIcon, "glaze-device-desktop-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceDesktopDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceDesktopDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceDesktopDownIcon, "glaze-device-desktop-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceMobileCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceMobileCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceMobileCheckIcon, "glaze-device-mobile-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceMobilePlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceMobilePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceMobilePlusIcon, "glaze-device-mobile-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceMobileMessageIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceMobileMessageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceMobileMessageIcon, "glaze-device-mobile-message-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceMobileOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceMobileOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceMobileOffIcon, "glaze-device-mobile-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceMobileSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceMobileSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceMobileSearchIcon, "glaze-device-mobile-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceMobileChargingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceMobileChargingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceMobileChargingIcon, "glaze-device-mobile-charging-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceTvOldIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceTvOldIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceTvOldIcon, "glaze-device-tv-old-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceVisionProIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceVisionProIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceVisionProIcon, "glaze-device-vision-pro-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceRemoteIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceRemoteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceRemoteIcon, "glaze-device-remote-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceSimIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceSimIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceSimIcon, "glaze-device-sim-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceUsbIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceUsbIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceUsbIcon, "glaze-device-usb-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceLandlinePhoneIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceLandlinePhoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceLandlinePhoneIcon, "glaze-device-landline-phone-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceProjectorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceProjectorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceProjectorIcon, "glaze-device-projector-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceComputerCameraIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceComputerCameraIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceComputerCameraIcon, "glaze-device-computer-camera-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeviceHeartMonitorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceHeartMonitorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceHeartMonitorIcon, "glaze-device-heart-monitor-icon", never, {}, {}, never, never, true, never>;
}
export declare class DevicesPcIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DevicesPcIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DevicesPcIcon, "glaze-devices-pc-icon", never, {}, {}, never, never, true, never>;
}
export declare class Battery2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Battery2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Battery2Icon, "glaze-battery-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class Battery3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Battery3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Battery3Icon, "glaze-battery-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class BatteryEcoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BatteryEcoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BatteryEcoIcon, "glaze-battery-eco-icon", never, {}, {}, never, never, true, never>;
}
export declare class BatteryOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BatteryOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BatteryOffIcon, "glaze-battery-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class BatteryExclamationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BatteryExclamationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BatteryExclamationIcon, "glaze-battery-exclamation-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlugXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlugXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlugXIcon, "glaze-plug-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlugConnectedXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlugConnectedXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlugConnectedXIcon, "glaze-plug-connected-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class Wifi1Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Wifi1Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Wifi1Icon, "glaze-wifi-1-icon", never, {}, {}, never, never, true, never>;
}
export declare class Wifi2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Wifi2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Wifi2Icon, "glaze-wifi-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class AntennaBars1Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AntennaBars1Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AntennaBars1Icon, "glaze-antenna-bars-1-icon", never, {}, {}, never, never, true, never>;
}
export declare class AntennaBars3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AntennaBars3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AntennaBars3Icon, "glaze-antenna-bars-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class AntennaBars5Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AntennaBars5Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AntennaBars5Icon, "glaze-antenna-bars-5-icon", never, {}, {}, never, never, true, never>;
}
export declare class CellSignal5Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CellSignal5Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CellSignal5Icon, "glaze-cell-signal-5-icon", never, {}, {}, never, never, true, never>;
}
export declare class BluetoothConnectedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BluetoothConnectedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BluetoothConnectedIcon, "glaze-bluetooth-connected-icon", never, {}, {}, never, never, true, never>;
}
export declare class Mouse2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Mouse2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Mouse2Icon, "glaze-mouse-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class KeyboardHideIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<KeyboardHideIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KeyboardHideIcon, "glaze-keyboard-hide-icon", never, {}, {}, never, never, true, never>;
}
export declare class RouterOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RouterOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RouterOffIcon, "glaze-router-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class MicrowaveIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MicrowaveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MicrowaveIcon, "glaze-microwave-icon", never, {}, {}, never, never, true, never>;
}
export declare class BlenderIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BlenderIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BlenderIcon, "glaze-blender-icon", never, {}, {}, never, never, true, never>;
}
export declare class OutletIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<OutletIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OutletIcon, "glaze-outlet-icon", never, {}, {}, never, never, true, never>;
}
export declare class Lamp2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Lamp2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Lamp2Icon, "glaze-lamp-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class SolarPanelIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SolarPanelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SolarPanelIcon, "glaze-solar-panel-icon", never, {}, {}, never, never, true, never>;
}
export declare class SolarElectricityIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SolarElectricityIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SolarElectricityIcon, "glaze-solar-electricity-icon", never, {}, {}, never, never, true, never>;
}
export declare class RechargingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RechargingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RechargingIcon, "glaze-recharging-icon", never, {}, {}, never, never, true, never>;
}
export declare class PropellerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PropellerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PropellerIcon, "glaze-propeller-icon", never, {}, {}, never, never, true, never>;
}
export declare class DroneIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DroneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DroneIcon, "glaze-drone-icon", never, {}, {}, never, never, true, never>;
}
export declare class CarFanIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CarFanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CarFanIcon, "glaze-car-fan-icon", never, {}, {}, never, never, true, never>;
}
export declare class ServerSparkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ServerSparkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ServerSparkIcon, "glaze-server-spark-icon", never, {}, {}, never, never, true, never>;
}
export declare class DatabaseHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseHeartIcon, "glaze-database-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class CodeCircleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CodeCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CodeCircleIcon, "glaze-code-circle-icon", never, {}, {}, never, never, true, never>;
}
export declare class PromptIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PromptIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PromptIcon, "glaze-prompt-icon", never, {}, {}, never, never, true, never>;
}
export declare class BracketsAngleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BracketsAngleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BracketsAngleIcon, "glaze-brackets-angle-icon", never, {}, {}, never, never, true, never>;
}
export declare class ParenthesesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ParenthesesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ParenthesesIcon, "glaze-parentheses-icon", never, {}, {}, never, never, true, never>;
}
export declare class JsonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<JsonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<JsonIcon, "glaze-json-icon", never, {}, {}, never, never, true, never>;
}
export declare class HtmlIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HtmlIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HtmlIcon, "glaze-html-icon", never, {}, {}, never, never, true, never>;
}
export declare class SqlIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SqlIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SqlIcon, "glaze-sql-icon", never, {}, {}, never, never, true, never>;
}
export declare class MarkdownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MarkdownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MarkdownIcon, "glaze-markdown-icon", never, {}, {}, never, never, true, never>;
}
export declare class GitPullRequestClosedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitPullRequestClosedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitPullRequestClosedIcon, "glaze-git-pull-request-closed-icon", never, {}, {}, never, never, true, never>;
}
export declare class GitPullRequestDraftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitPullRequestDraftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitPullRequestDraftIcon, "glaze-git-pull-request-draft-icon", never, {}, {}, never, never, true, never>;
}
export declare class TestPipe2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TestPipe2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TestPipe2Icon, "glaze-test-pipe-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class PackageOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PackageOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PackageOffIcon, "glaze-package-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class CubePlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CubePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CubePlusIcon, "glaze-cube-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class Cube3dSphereIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Cube3dSphereIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Cube3dSphereIcon, "glaze-cube-3d-sphere-icon", never, {}, {}, never, never, true, never>;
}
export declare class CubeUnfoldedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CubeUnfoldedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CubeUnfoldedIcon, "glaze-cube-unfolded-icon", never, {}, {}, never, never, true, never>;
}
export declare class BoxModelIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoxModelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoxModelIcon, "glaze-box-model-icon", never, {}, {}, never, never, true, never>;
}
export declare class ComponentsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ComponentsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ComponentsIcon, "glaze-components-icon", never, {}, {}, never, never, true, never>;
}
export declare class AssemblyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AssemblyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AssemblyIcon, "glaze-assembly-icon", never, {}, {}, never, never, true, never>;
}
export declare class AutomationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AutomationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AutomationIcon, "glaze-automation-icon", never, {}, {}, never, never, true, never>;
}
export declare class NetworkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<NetworkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NetworkIcon, "glaze-network-icon", never, {}, {}, never, never, true, never>;
}
export declare class LoadBalancerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LoadBalancerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LoadBalancerIcon, "glaze-load-balancer-icon", never, {}, {}, never, never, true, never>;
}
export declare class LambdaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LambdaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LambdaIcon, "glaze-lambda-icon", never, {}, {}, never, never, true, never>;
}
export declare class HttpDeleteIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HttpDeleteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HttpDeleteIcon, "glaze-http-delete-icon", never, {}, {}, never, never, true, never>;
}
export declare class HttpPutIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HttpPutIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HttpPutIcon, "glaze-http-put-icon", never, {}, {}, never, never, true, never>;
}
export declare class HttpPatchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HttpPatchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HttpPatchIcon, "glaze-http-patch-icon", never, {}, {}, never, never, true, never>;
}
export declare class CodeMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CodeMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CodeMinusIcon, "glaze-code-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class CodeOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CodeOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CodeOffIcon, "glaze-code-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class DatabasePlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabasePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabasePlusIcon, "glaze-database-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class DatabaseMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseMinusIcon, "glaze-database-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class DatabaseXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseXIcon, "glaze-database-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class DatabaseEditIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseEditIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseEditIcon, "glaze-database-edit-icon", never, {}, {}, never, never, true, never>;
}
export declare class DatabaseShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseShareIcon, "glaze-database-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class RelationOneToManyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RelationOneToManyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RelationOneToManyIcon, "glaze-relation-one-to-many-icon", never, {}, {}, never, never, true, never>;
}
export declare class RelationManyToManyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RelationManyToManyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RelationManyToManyIcon, "glaze-relation-many-to-many-icon", never, {}, {}, never, never, true, never>;
}
export declare class HexagonsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HexagonsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HexagonsIcon, "glaze-hexagons-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudNetworkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudNetworkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudNetworkIcon, "glaze-cloud-network-icon", never, {}, {}, never, never, true, never>;
}
export declare class CsvIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CsvIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CsvIcon, "glaze-csv-icon", never, {}, {}, never, never, true, never>;
}
export declare class AugmentedRealityIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AugmentedRealityIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AugmentedRealityIcon, "glaze-augmented-reality-icon", never, {}, {}, never, never, true, never>;
}
export declare class View360Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<View360Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<View360Icon, "glaze-view-360-icon", never, {}, {}, never, never, true, never>;
}
export declare class MatrixIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MatrixIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MatrixIcon, "glaze-matrix-icon", never, {}, {}, never, never, true, never>;
}
export declare class TomlIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TomlIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TomlIcon, "glaze-toml-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudCheckIcon, "glaze-cloud-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudXIcon, "glaze-cloud-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudPlusIcon, "glaze-cloud-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudMinusIcon, "glaze-cloud-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudSearchIcon, "glaze-cloud-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudShareIcon, "glaze-cloud-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudExclamationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudExclamationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudExclamationIcon, "glaze-cloud-exclamation-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudStarIcon, "glaze-cloud-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudHeartIcon, "glaze-cloud-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudQuestionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudQuestionIcon, "glaze-cloud-question-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudPinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudPinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudPinIcon, "glaze-cloud-pin-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudDownIcon, "glaze-cloud-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudUpIcon, "glaze-cloud-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudDollarIcon, "glaze-cloud-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class CloudPauseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudPauseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudPauseIcon, "glaze-cloud-pause-icon", never, {}, {}, never, never, true, never>;
}
export declare class StackPushIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StackPushIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StackPushIcon, "glaze-stack-push-icon", never, {}, {}, never, never, true, never>;
}
export declare class StackPopIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StackPopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StackPopIcon, "glaze-stack-pop-icon", never, {}, {}, never, never, true, never>;
}
export declare class StackFrontIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StackFrontIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StackFrontIcon, "glaze-stack-front-icon", never, {}, {}, never, never, true, never>;
}
export declare class StackBackIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StackBackIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StackBackIcon, "glaze-stack-back-icon", never, {}, {}, never, never, true, never>;
}
export declare class StackMiddleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StackMiddleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StackMiddleIcon, "glaze-stack-middle-icon", never, {}, {}, never, never, true, never>;
}
export declare class AiIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AiIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AiIcon, "glaze-ai-icon", never, {}, {}, never, never, true, never>;
}
export declare class RobotFaceIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RobotFaceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RobotFaceIcon, "glaze-robot-face-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartDots3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartDots3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartDots3Icon, "glaze-chart-dots-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class TextScan2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextScan2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextScan2Icon, "glaze-text-scan-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class InputAiIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<InputAiIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InputAiIcon, "glaze-input-ai-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileAiIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileAiIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileAiIcon, "glaze-file-ai-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircuitBulbIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircuitBulbIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircuitBulbIcon, "glaze-circuit-bulb-icon", never, {}, {}, never, never, true, never>;
}
export declare class CrystalBallIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CrystalBallIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CrystalBallIcon, "glaze-crystal-ball-icon", never, {}, {}, never, never, true, never>;
}
export declare class WandOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WandOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WandOffIcon, "glaze-wand-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class UserHexagonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserHexagonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserHexagonIcon, "glaze-user-hexagon-icon", never, {}, {}, never, never, true, never>;
}
export declare class MagnetIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MagnetIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MagnetIcon, "glaze-magnet-icon", never, {}, {}, never, never, true, never>;
}
export declare class Hexagon3dIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Hexagon3dIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Hexagon3dIcon, "glaze-hexagon-3d-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldIcon, "glaze-shield-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldPlusIcon, "glaze-shield-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldMinusIcon, "glaze-shield-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldOffIcon, "glaze-shield-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldSearchIcon, "glaze-shield-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldStarIcon, "glaze-shield-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldHeartIcon, "glaze-shield-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldExclamationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldExclamationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldExclamationIcon, "glaze-shield-exclamation-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldQuestionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldQuestionIcon, "glaze-shield-question-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldBoltIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldBoltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldBoltIcon, "glaze-shield-bolt-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldCodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldCodeIcon, "glaze-shield-code-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldDollarIcon, "glaze-shield-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldPinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldPinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldPinIcon, "glaze-shield-pin-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShieldCheckeredIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldCheckeredIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldCheckeredIcon, "glaze-shield-checkered-icon", never, {}, {}, never, never, true, never>;
}
export declare class LockCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockCheckIcon, "glaze-lock-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class LockXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockXIcon, "glaze-lock-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class LockHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockHeartIcon, "glaze-lock-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class LockStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockStarIcon, "glaze-lock-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class LockOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockOffIcon, "glaze-lock-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class LockPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockPlusIcon, "glaze-lock-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class LockExclamationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockExclamationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockExclamationIcon, "glaze-lock-exclamation-icon", never, {}, {}, never, never, true, never>;
}
export declare class BiohazardIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BiohazardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BiohazardIcon, "glaze-biohazard-icon", never, {}, {}, never, never, true, never>;
}
export declare class RadioactiveIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RadioactiveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RadioactiveIcon, "glaze-radioactive-icon", never, {}, {}, never, never, true, never>;
}
export declare class SkullIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SkullIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SkullIcon, "glaze-skull-icon", never, {}, {}, never, never, true, never>;
}
export declare class BombIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BombIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BombIcon, "glaze-bomb-icon", never, {}, {}, never, never, true, never>;
}
export declare class FireExtinguisherIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FireExtinguisherIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FireExtinguisherIcon, "glaze-fire-extinguisher-icon", never, {}, {}, never, never, true, never>;
}
export declare class FireHydrantIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FireHydrantIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FireHydrantIcon, "glaze-fire-hydrant-icon", never, {}, {}, never, never, true, never>;
}
export declare class FiretruckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FiretruckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FiretruckIcon, "glaze-firetruck-icon", never, {}, {}, never, never, true, never>;
}
export declare class BarrierBlockIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BarrierBlockIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BarrierBlockIcon, "glaze-barrier-block-icon", never, {}, {}, never, never, true, never>;
}
export declare class TrafficConeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrafficConeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrafficConeIcon, "glaze-traffic-cone-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeCheckIcon, "glaze-eye-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeXIcon, "glaze-eye-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeSearchIcon, "glaze-eye-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeEditIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeEditIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeEditIcon, "glaze-eye-edit-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeHeartIcon, "glaze-eye-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeExclamationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeExclamationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeExclamationIcon, "glaze-eye-exclamation-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeClosedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeClosedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeClosedIcon, "glaze-eye-closed-icon", never, {}, {}, never, never, true, never>;
}
export declare class HelmetIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HelmetIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HelmetIcon, "glaze-helmet-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingArchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingArchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingArchIcon, "glaze-building-arch-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingChurchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingChurchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingChurchIcon, "glaze-building-church-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingMosqueIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingMosqueIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingMosqueIcon, "glaze-building-mosque-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingPavilionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingPavilionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingPavilionIcon, "glaze-building-pavilion-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingTunnelIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingTunnelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingTunnelIcon, "glaze-building-tunnel-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingAirportIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingAirportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingAirportIcon, "glaze-building-airport-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingWindTurbineIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingWindTurbineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingWindTurbineIcon, "glaze-building-wind-turbine-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingEstateIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingEstateIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingEstateIcon, "glaze-building-estate-icon", never, {}, {}, never, never, true, never>;
}
export declare class BuildingPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingPlusIcon, "glaze-building-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class FerryIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FerryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FerryIcon, "glaze-ferry-icon", never, {}, {}, never, never, true, never>;
}
export declare class SpeedboatIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SpeedboatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SpeedboatIcon, "glaze-speedboat-icon", never, {}, {}, never, never, true, never>;
}
export declare class TractorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TractorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TractorIcon, "glaze-tractor-icon", never, {}, {}, never, never, true, never>;
}
export declare class CarCrashIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CarCrashIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CarCrashIcon, "glaze-car-crash-icon", never, {}, {}, never, never, true, never>;
}
export declare class CarTurbineIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CarTurbineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CarTurbineIcon, "glaze-car-turbine-icon", never, {}, {}, never, never, true, never>;
}
export declare class RollercoasterIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RollercoasterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RollercoasterIcon, "glaze-rollercoaster-icon", never, {}, {}, never, never, true, never>;
}
export declare class ElevatorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ElevatorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ElevatorIcon, "glaze-elevator-icon", never, {}, {}, never, never, true, never>;
}
export declare class EscalatorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EscalatorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EscalatorIcon, "glaze-escalator-icon", never, {}, {}, never, never, true, never>;
}
export declare class EscalatorUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EscalatorUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EscalatorUpIcon, "glaze-escalator-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class StairsUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StairsUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StairsUpIcon, "glaze-stairs-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class HelicopterLandingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HelicopterLandingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HelicopterLandingIcon, "glaze-helicopter-landing-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlaneInflightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlaneInflightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlaneInflightIcon, "glaze-plane-inflight-icon", never, {}, {}, never, never, true, never>;
}
export declare class ParachuteIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ParachuteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ParachuteIcon, "glaze-parachute-icon", never, {}, {}, never, never, true, never>;
}
export declare class RocketOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RocketOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RocketOffIcon, "glaze-rocket-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class UfoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<UfoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UfoIcon, "glaze-ufo-icon", never, {}, {}, never, never, true, never>;
}
export declare class RvTruckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RvTruckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RvTruckIcon, "glaze-rv-truck-icon", never, {}, {}, never, never, true, never>;
}
export declare class HorseIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HorseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HorseIcon, "glaze-horse-icon", never, {}, {}, never, never, true, never>;
}
export declare class FenceIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FenceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FenceIcon, "glaze-fence-icon", never, {}, {}, never, never, true, never>;
}
export declare class FountainIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FountainIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FountainIcon, "glaze-fountain-icon", never, {}, {}, never, never, true, never>;
}
export declare class EngineIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EngineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EngineIcon, "glaze-engine-icon", never, {}, {}, never, never, true, never>;
}
export declare class ParkingCircleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ParkingCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ParkingCircleIcon, "glaze-parking-circle-icon", never, {}, {}, never, never, true, never>;
}
export declare class AirBalloonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AirBalloonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AirBalloonIcon, "glaze-air-balloon-icon", never, {}, {}, never, never, true, never>;
}
export declare class BusOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BusOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BusOffIcon, "glaze-bus-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class SleighIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SleighIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SleighIcon, "glaze-sleigh-icon", never, {}, {}, never, never, true, never>;
}
export declare class AerialLiftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AerialLiftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AerialLiftIcon, "glaze-aerial-lift-icon", never, {}, {}, never, never, true, never>;
}
export declare class Plant2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Plant2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Plant2Icon, "glaze-plant-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class Clover2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Clover2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Clover2Icon, "glaze-clover-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class Leaf2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Leaf2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Leaf2Icon, "glaze-leaf-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class GrowthIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GrowthIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GrowthIcon, "glaze-growth-icon", never, {}, {}, never, never, true, never>;
}
export declare class PumpkinScaryIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PumpkinScaryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PumpkinScaryIcon, "glaze-pumpkin-scary-icon", never, {}, {}, never, never, true, never>;
}
export declare class BatIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BatIcon, "glaze-bat-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeerIcon, "glaze-deer-icon", never, {}, {}, never, never, true, never>;
}
export declare class PigIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PigIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PigIcon, "glaze-pig-icon", never, {}, {}, never, never, true, never>;
}
export declare class DogBowlIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DogBowlIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DogBowlIcon, "glaze-dog-bowl-icon", never, {}, {}, never, never, true, never>;
}
export declare class MeteorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MeteorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MeteorIcon, "glaze-meteor-icon", never, {}, {}, never, never, true, never>;
}
export declare class MistIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MistIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MistIcon, "glaze-mist-icon", never, {}, {}, never, never, true, never>;
}
export declare class Sunset2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Sunset2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Sunset2Icon, "glaze-sunset-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class DropletsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DropletsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DropletsIcon, "glaze-droplets-icon", never, {}, {}, never, never, true, never>;
}
export declare class DropletOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DropletOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DropletOffIcon, "glaze-droplet-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class SnowflakeOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SnowflakeOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SnowflakeOffIcon, "glaze-snowflake-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class SeedlingOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SeedlingOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SeedlingOffIcon, "glaze-seedling-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class FlowerOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FlowerOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlowerOffIcon, "glaze-flower-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class WindmillIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WindmillIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WindmillIcon, "glaze-windmill-icon", never, {}, {}, never, never, true, never>;
}
export declare class HorseshoeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HorseshoeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HorseshoeIcon, "glaze-horseshoe-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZodiacAriesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZodiacAriesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZodiacAriesIcon, "glaze-zodiac-aries-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZodiacTaurusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZodiacTaurusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZodiacTaurusIcon, "glaze-zodiac-taurus-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZodiacGeminiIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZodiacGeminiIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZodiacGeminiIcon, "glaze-zodiac-gemini-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZodiacCancerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZodiacCancerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZodiacCancerIcon, "glaze-zodiac-cancer-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZodiacLeoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZodiacLeoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZodiacLeoIcon, "glaze-zodiac-leo-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZodiacVirgoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZodiacVirgoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZodiacVirgoIcon, "glaze-zodiac-virgo-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZodiacLibraIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZodiacLibraIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZodiacLibraIcon, "glaze-zodiac-libra-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZodiacScorpioIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZodiacScorpioIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZodiacScorpioIcon, "glaze-zodiac-scorpio-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZodiacSagittariusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZodiacSagittariusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZodiacSagittariusIcon, "glaze-zodiac-sagittarius-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZodiacCapricornIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZodiacCapricornIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZodiacCapricornIcon, "glaze-zodiac-capricorn-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZodiacAquariusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZodiacAquariusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZodiacAquariusIcon, "glaze-zodiac-aquarius-icon", never, {}, {}, never, never, true, never>;
}
export declare class ZodiacPiscesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZodiacPiscesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZodiacPiscesIcon, "glaze-zodiac-pisces-icon", never, {}, {}, never, never, true, never>;
}
export declare class SunOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunOffIcon, "glaze-sun-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class SunElectricityIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunElectricityIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunElectricityIcon, "glaze-sun-electricity-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoonOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoonOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoonOffIcon, "glaze-moon-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class TemperaturePlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TemperaturePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TemperaturePlusIcon, "glaze-temperature-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class TemperatureMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TemperatureMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TemperatureMinusIcon, "glaze-temperature-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class SnowboardingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SnowboardingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SnowboardingIcon, "glaze-snowboarding-icon", never, {}, {}, never, never, true, never>;
}
export declare class WindOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WindOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WindOffIcon, "glaze-wind-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class BowlSpoonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BowlSpoonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BowlSpoonIcon, "glaze-bowl-spoon-icon", never, {}, {}, never, never, true, never>;
}
export declare class BowlChopsticksIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BowlChopsticksIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BowlChopsticksIcon, "glaze-bowl-chopsticks-icon", never, {}, {}, never, never, true, never>;
}
export declare class MelonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MelonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MelonIcon, "glaze-melon-icon", never, {}, {}, never, never, true, never>;
}
export declare class MilkshakeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MilkshakeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MilkshakeIcon, "glaze-milkshake-icon", never, {}, {}, never, never, true, never>;
}
export declare class BubbleTeaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BubbleTeaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BubbleTeaIcon, "glaze-bubble-tea-icon", never, {}, {}, never, never, true, never>;
}
export declare class TeapotIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TeapotIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TeapotIcon, "glaze-teapot-icon", never, {}, {}, never, never, true, never>;
}
export declare class MugIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MugIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MugIcon, "glaze-mug-icon", never, {}, {}, never, never, true, never>;
}
export declare class GlassChampagneIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GlassChampagneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GlassChampagneIcon, "glaze-glass-champagne-icon", never, {}, {}, never, never, true, never>;
}
export declare class GlassGinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GlassGinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GlassGinIcon, "glaze-glass-gin-icon", never, {}, {}, never, never, true, never>;
}
export declare class EggFriedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EggFriedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EggFriedIcon, "glaze-egg-fried-icon", never, {}, {}, never, never, true, never>;
}
export declare class GrillForkIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GrillForkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GrillForkIcon, "glaze-grill-fork-icon", never, {}, {}, never, never, true, never>;
}
export declare class GrillSpatulaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GrillSpatulaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GrillSpatulaIcon, "glaze-grill-spatula-icon", never, {}, {}, never, never, true, never>;
}
export declare class Lemon2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Lemon2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Lemon2Icon, "glaze-lemon-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class LadleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LadleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LadleIcon, "glaze-ladle-icon", never, {}, {}, never, never, true, never>;
}
export declare class BladeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BladeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BladeIcon, "glaze-blade-icon", never, {}, {}, never, never, true, never>;
}
export declare class ToolsKitchen3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ToolsKitchen3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ToolsKitchen3Icon, "glaze-tools-kitchen-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class SaltIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SaltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SaltIcon, "glaze-salt-icon", never, {}, {}, never, never, true, never>;
}
export declare class CandleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CandleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CandleIcon, "glaze-candle-icon", never, {}, {}, never, never, true, never>;
}
export declare class CoffeeOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoffeeOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoffeeOffIcon, "glaze-coffee-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class DumplingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DumplingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DumplingIcon, "glaze-dumpling-icon", never, {}, {}, never, never, true, never>;
}
export declare class EggsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EggsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EggsIcon, "glaze-eggs-icon", never, {}, {}, never, never, true, never>;
}
export declare class StarfruitIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<StarfruitIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StarfruitIcon, "glaze-starfruit-icon", never, {}, {}, never, never, true, never>;
}
export declare class VaccineBottleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VaccineBottleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VaccineBottleIcon, "glaze-vaccine-bottle-icon", never, {}, {}, never, never, true, never>;
}
export declare class VirusSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VirusSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VirusSearchIcon, "glaze-virus-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class VirusOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VirusOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VirusOffIcon, "glaze-virus-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class HospitalCircleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HospitalCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HospitalCircleIcon, "glaze-hospital-circle-icon", never, {}, {}, never, never, true, never>;
}
export declare class RibbonHealthIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RibbonHealthIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RibbonHealthIcon, "glaze-ribbon-health-icon", never, {}, {}, never, never, true, never>;
}
export declare class FaceMaskIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FaceMaskIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FaceMaskIcon, "glaze-face-mask-icon", never, {}, {}, never, never, true, never>;
}
export declare class HealthRecognitionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HealthRecognitionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HealthRecognitionIcon, "glaze-health-recognition-icon", never, {}, {}, never, never, true, never>;
}
export declare class BodyScanIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BodyScanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BodyScanIcon, "glaze-body-scan-icon", never, {}, {}, never, never, true, never>;
}
export declare class MedicineSyrupIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MedicineSyrupIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MedicineSyrupIcon, "glaze-medicine-syrup-icon", never, {}, {}, never, never, true, never>;
}
export declare class DisabledIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DisabledIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DisabledIcon, "glaze-disabled-icon", never, {}, {}, never, never, true, never>;
}
export declare class CrutchesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CrutchesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CrutchesIcon, "glaze-crutches-icon", never, {}, {}, never, never, true, never>;
}
export declare class ToiletPaperIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ToiletPaperIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ToiletPaperIcon, "glaze-toilet-paper-icon", never, {}, {}, never, never, true, never>;
}
export declare class BleachIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BleachIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BleachIcon, "glaze-bleach-icon", never, {}, {}, never, never, true, never>;
}
export declare class SmokingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SmokingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SmokingIcon, "glaze-smoking-icon", never, {}, {}, never, never, true, never>;
}
export declare class SmokingNoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SmokingNoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SmokingNoIcon, "glaze-smoking-no-icon", never, {}, {}, never, never, true, never>;
}
export declare class CannabisIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CannabisIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CannabisIcon, "glaze-cannabis-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeartBrokenIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartBrokenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartBrokenIcon, "glaze-heart-broken-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeartCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartCheckIcon, "glaze-heart-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeartXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartXIcon, "glaze-heart-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeartMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartMinusIcon, "glaze-heart-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeartSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartSearchIcon, "glaze-heart-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeartShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartShareIcon, "glaze-heart-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class HeartBoltIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartBoltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartBoltIcon, "glaze-heart-bolt-icon", never, {}, {}, never, never, true, never>;
}
export declare class RazorElectricIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RazorElectricIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RazorElectricIcon, "glaze-razor-electric-icon", never, {}, {}, never, never, true, never>;
}
export declare class RazorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RazorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RazorIcon, "glaze-razor-icon", never, {}, {}, never, never, true, never>;
}
export declare class WashIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WashIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WashIcon, "glaze-wash-icon", never, {}, {}, never, never, true, never>;
}
export declare class WashHandIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WashHandIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WashHandIcon, "glaze-wash-hand-icon", never, {}, {}, never, never, true, never>;
}
export declare class DentalBrokenIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DentalBrokenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DentalBrokenIcon, "glaze-dental-broken-icon", never, {}, {}, never, never, true, never>;
}
export declare class Dna2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Dna2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Dna2Icon, "glaze-dna-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class HandSanitizerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HandSanitizerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HandSanitizerIcon, "glaze-hand-sanitizer-icon", never, {}, {}, never, never, true, never>;
}
export declare class PhysotherapistIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhysotherapistIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhysotherapistIcon, "glaze-physotherapist-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlayBasketballIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayBasketballIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayBasketballIcon, "glaze-play-basketball-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlayVolleyballIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayVolleyballIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayVolleyballIcon, "glaze-play-volleyball-icon", never, {}, {}, never, never, true, never>;
}
export declare class JumpRopeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<JumpRopeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<JumpRopeIcon, "glaze-jump-rope-icon", never, {}, {}, never, never, true, never>;
}
export declare class GymnasticsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GymnasticsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GymnasticsIcon, "glaze-gymnastics-icon", never, {}, {}, never, never, true, never>;
}
export declare class CricketIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CricketIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CricketIcon, "glaze-cricket-icon", never, {}, {}, never, never, true, never>;
}
export declare class CurlingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurlingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurlingIcon, "glaze-curling-icon", never, {}, {}, never, never, true, never>;
}
export declare class RollerSkatingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RollerSkatingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RollerSkatingIcon, "glaze-roller-skating-icon", never, {}, {}, never, never, true, never>;
}
export declare class BowIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BowIcon, "glaze-bow-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChessIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChessIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChessIcon, "glaze-chess-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChessKingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChessKingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChessKingIcon, "glaze-chess-king-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChessQueenIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChessQueenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChessQueenIcon, "glaze-chess-queen-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChessKnightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChessKnightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChessKnightIcon, "glaze-chess-knight-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChessBishopIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChessBishopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChessBishopIcon, "glaze-chess-bishop-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChessRookIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChessRookIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChessRookIcon, "glaze-chess-rook-icon", never, {}, {}, never, never, true, never>;
}
export declare class DiceIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DiceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DiceIcon, "glaze-dice-icon", never, {}, {}, never, never, true, never>;
}
export declare class Dice1Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Dice1Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Dice1Icon, "glaze-dice-1-icon", never, {}, {}, never, never, true, never>;
}
export declare class Dice2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Dice2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Dice2Icon, "glaze-dice-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class Dice3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Dice3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Dice3Icon, "glaze-dice-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class Dice4Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Dice4Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Dice4Icon, "glaze-dice-4-icon", never, {}, {}, never, never, true, never>;
}
export declare class Dice5Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Dice5Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Dice5Icon, "glaze-dice-5-icon", never, {}, {}, never, never, true, never>;
}
export declare class Dice6Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Dice6Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Dice6Icon, "glaze-dice-6-icon", never, {}, {}, never, never, true, never>;
}
export declare class PlayCardStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayCardStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayCardStarIcon, "glaze-play-card-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class Puzzle2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Puzzle2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Puzzle2Icon, "glaze-puzzle-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class LegoIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LegoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LegoIcon, "glaze-lego-icon", never, {}, {}, never, never, true, never>;
}
export declare class JokerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<JokerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<JokerIcon, "glaze-joker-icon", never, {}, {}, never, never, true, never>;
}
export declare class BalloonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BalloonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BalloonIcon, "glaze-balloon-icon", never, {}, {}, never, never, true, never>;
}
export declare class ScubaDivingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScubaDivingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScubaDivingIcon, "glaze-scuba-diving-icon", never, {}, {}, never, never, true, never>;
}
export declare class ScubaMaskIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScubaMaskIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScubaMaskIcon, "glaze-scuba-mask-icon", never, {}, {}, never, never, true, never>;
}
export declare class MonkeybarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MonkeybarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MonkeybarIcon, "glaze-monkeybar-icon", never, {}, {}, never, never, true, never>;
}
export declare class GoGameIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GoGameIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GoGameIcon, "glaze-go-game-icon", never, {}, {}, never, never, true, never>;
}
export declare class PoolOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PoolOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PoolOffIcon, "glaze-pool-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class BilliardsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BilliardsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BilliardsIcon, "glaze-billiards-icon", never, {}, {}, never, never, true, never>;
}
export declare class AwardOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AwardOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AwardOffIcon, "glaze-award-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class LaurelWreathIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LaurelWreathIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LaurelWreathIcon, "glaze-laurel-wreath-icon", never, {}, {}, never, never, true, never>;
}
export declare class LaurelWreath1Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LaurelWreath1Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LaurelWreath1Icon, "glaze-laurel-wreath-1-icon", never, {}, {}, never, never, true, never>;
}
export declare class FidgetSpinnerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FidgetSpinnerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FidgetSpinnerIcon, "glaze-fidget-spinner-icon", never, {}, {}, never, never, true, never>;
}
export declare class TrophyOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrophyOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrophyOffIcon, "glaze-trophy-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClubsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClubsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClubsIcon, "glaze-clubs-icon", never, {}, {}, never, never, true, never>;
}
export declare class SpadeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SpadeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SpadeIcon, "glaze-spade-icon", never, {}, {}, never, never, true, never>;
}
export declare class DiamondsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DiamondsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DiamondsIcon, "glaze-diamonds-icon", never, {}, {}, never, never, true, never>;
}
export declare class LadderIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LadderIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LadderIcon, "glaze-ladder-icon", never, {}, {}, never, never, true, never>;
}
export declare class AxeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AxeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AxeIcon, "glaze-axe-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShovelIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShovelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShovelIcon, "glaze-shovel-icon", never, {}, {}, never, never, true, never>;
}
export declare class PickIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PickIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PickIcon, "glaze-pick-icon", never, {}, {}, never, never, true, never>;
}
export declare class NutIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<NutIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NutIcon, "glaze-nut-icon", never, {}, {}, never, never, true, never>;
}
export declare class BackhoeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BackhoeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BackhoeIcon, "glaze-backhoe-icon", never, {}, {}, never, never, true, never>;
}
export declare class BulldozerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BulldozerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BulldozerIcon, "glaze-bulldozer-icon", never, {}, {}, never, never, true, never>;
}
export declare class BarrelIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BarrelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BarrelIcon, "glaze-barrel-icon", never, {}, {}, never, never, true, never>;
}
export declare class SockIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SockIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SockIcon, "glaze-sock-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChristmasTreeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChristmasTreeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChristmasTreeIcon, "glaze-christmas-tree-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChristmasBallIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChristmasBallIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChristmasBallIcon, "glaze-christmas-ball-icon", never, {}, {}, never, never, true, never>;
}
export declare class MenorahIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MenorahIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MenorahIcon, "glaze-menorah-icon", never, {}, {}, never, never, true, never>;
}
export declare class CrossIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CrossIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CrossIcon, "glaze-cross-icon", never, {}, {}, never, never, true, never>;
}
export declare class JewishStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<JewishStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<JewishStarIcon, "glaze-jewish-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class OmIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<OmIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OmIcon, "glaze-om-icon", never, {}, {}, never, never, true, never>;
}
export declare class BibleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BibleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BibleIcon, "glaze-bible-icon", never, {}, {}, never, never, true, never>;
}
export declare class YinYangIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<YinYangIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<YinYangIcon, "glaze-yin-yang-icon", never, {}, {}, never, never, true, never>;
}
export declare class PeaceIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PeaceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PeaceIcon, "glaze-peace-icon", never, {}, {}, never, never, true, never>;
}
export declare class Flag2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Flag2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Flag2Icon, "glaze-flag-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class Flag3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Flag3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Flag3Icon, "glaze-flag-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class FlagOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FlagOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlagOffIcon, "glaze-flag-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class FlagCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FlagCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlagCheckIcon, "glaze-flag-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class FlagPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FlagPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlagPlusIcon, "glaze-flag-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class LighterIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LighterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LighterIcon, "glaze-lighter-icon", never, {}, {}, never, never, true, never>;
}
export declare class MatchstickIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MatchstickIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MatchstickIcon, "glaze-matchstick-icon", never, {}, {}, never, never, true, never>;
}
export declare class DeskIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeskIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeskIcon, "glaze-desk-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChairDirectorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChairDirectorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChairDirectorIcon, "glaze-chair-director-icon", never, {}, {}, never, never, true, never>;
}
export declare class Armchair2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Armchair2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Armchair2Icon, "glaze-armchair-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class ClothesRackIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClothesRackIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClothesRackIcon, "glaze-clothes-rack-icon", never, {}, {}, never, never, true, never>;
}
export declare class IroningIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<IroningIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IroningIcon, "glaze-ironing-icon", never, {}, {}, never, never, true, never>;
}
export declare class DiaperIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<DiaperIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DiaperIcon, "glaze-diaper-icon", never, {}, {}, never, never, true, never>;
}
export declare class HorseToyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HorseToyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HorseToyIcon, "glaze-horse-toy-icon", never, {}, {}, never, never, true, never>;
}
export declare class PooIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PooIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PooIcon, "glaze-poo-icon", never, {}, {}, never, never, true, never>;
}
export declare class GraveIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GraveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GraveIcon, "glaze-grave-icon", never, {}, {}, never, never, true, never>;
}
export declare class CoffinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoffinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoffinIcon, "glaze-coffin-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlienIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlienIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlienIcon, "glaze-alien-icon", never, {}, {}, never, never, true, never>;
}
export declare class LifebuoyOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LifebuoyOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LifebuoyOffIcon, "glaze-lifebuoy-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class PicnicTableIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PicnicTableIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PicnicTableIcon, "glaze-picnic-table-icon", never, {}, {}, never, never, true, never>;
}
export declare class WallIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WallIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WallIcon, "glaze-wall-icon", never, {}, {}, never, never, true, never>;
}
export declare class CarCraneIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CarCraneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CarCraneIcon, "glaze-car-crane-icon", never, {}, {}, never, never, true, never>;
}
export declare class ConeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ConeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ConeIcon, "glaze-cone-icon", never, {}, {}, never, never, true, never>;
}
export declare class Hanger2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Hanger2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Hanger2Icon, "glaze-hanger-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class Certificate2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Certificate2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Certificate2Icon, "glaze-certificate-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChalkboardTeacherIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChalkboardTeacherIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChalkboardTeacherIcon, "glaze-chalkboard-teacher-icon", never, {}, {}, never, never, true, never>;
}
export declare class Ruler2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Ruler2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Ruler2Icon, "glaze-ruler-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class Ruler3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Ruler3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Ruler3Icon, "glaze-ruler-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class GeometryIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GeometryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GeometryIcon, "glaze-geometry-icon", never, {}, {}, never, never, true, never>;
}
export declare class AbacusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AbacusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AbacusIcon, "glaze-abacus-icon", never, {}, {}, never, never, true, never>;
}
export declare class Flask2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Flask2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Flask2Icon, "glaze-flask-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class MathPiIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MathPiIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MathPiIcon, "glaze-math-pi-icon", never, {}, {}, never, never, true, never>;
}
export declare class MathIntegralIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MathIntegralIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MathIntegralIcon, "glaze-math-integral-icon", never, {}, {}, never, never, true, never>;
}
export declare class OmegaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<OmegaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OmegaIcon, "glaze-omega-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlphaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlphaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlphaIcon, "glaze-alpha-icon", never, {}, {}, never, never, true, never>;
}
export declare class BetaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BetaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BetaIcon, "glaze-beta-icon", never, {}, {}, never, never, true, never>;
}
export declare class VocabularyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VocabularyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VocabularyIcon, "glaze-vocabulary-icon", never, {}, {}, never, never, true, never>;
}
export declare class LanguageKatakanaIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LanguageKatakanaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LanguageKatakanaIcon, "glaze-language-katakana-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlphabetGreekIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlphabetGreekIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlphabetGreekIcon, "glaze-alphabet-greek-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlphabetArabicIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlphabetArabicIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlphabetArabicIcon, "glaze-alphabet-arabic-icon", never, {}, {}, never, never, true, never>;
}
export declare class AlphabetCyrillicIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlphabetCyrillicIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlphabetCyrillicIcon, "glaze-alphabet-cyrillic-icon", never, {}, {}, never, never, true, never>;
}
export declare class BookDownloadIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookDownloadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookDownloadIcon, "glaze-book-download-icon", never, {}, {}, never, never, true, never>;
}
export declare class BookOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookOffIcon, "glaze-book-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class MicroscopeOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MicroscopeOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MicroscopeOffIcon, "glaze-microscope-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class MathAvgIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MathAvgIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MathAvgIcon, "glaze-math-avg-icon", never, {}, {}, never, never, true, never>;
}
export declare class RulerOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RulerOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RulerOffIcon, "glaze-ruler-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class Percentage66Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Percentage66Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Percentage66Icon, "glaze-percentage-66-icon", never, {}, {}, never, never, true, never>;
}
export declare class TallymarksIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TallymarksIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TallymarksIcon, "glaze-tallymarks-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayersIntersectIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayersIntersectIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayersIntersectIcon, "glaze-layers-intersect-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayersUnionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayersUnionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayersUnionIcon, "glaze-layers-union-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayersSubtractIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayersSubtractIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayersSubtractIcon, "glaze-layers-subtract-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayersDifferenceIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayersDifferenceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayersDifferenceIcon, "glaze-layers-difference-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayersLinkedIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayersLinkedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayersLinkedIcon, "glaze-layers-linked-icon", never, {}, {}, never, never, true, never>;
}
export declare class SprayIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SprayIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SprayIcon, "glaze-spray-icon", never, {}, {}, never, never, true, never>;
}
export declare class ColorFilterIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ColorFilterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ColorFilterIcon, "glaze-color-filter-icon", never, {}, {}, never, never, true, never>;
}
export declare class BlendModeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BlendModeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BlendModeIcon, "glaze-blend-mode-icon", never, {}, {}, never, never, true, never>;
}
export declare class GradienterIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<GradienterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GradienterIcon, "glaze-gradienter-icon", never, {}, {}, never, never, true, never>;
}
export declare class TransformIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TransformIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TransformIcon, "glaze-transform-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutAlignLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutAlignLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutAlignLeftIcon, "glaze-layout-align-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutAlignCenterIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutAlignCenterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutAlignCenterIcon, "glaze-layout-align-center-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutAlignRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutAlignRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutAlignRightIcon, "glaze-layout-align-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutAlignTopIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutAlignTopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutAlignTopIcon, "glaze-layout-align-top-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutAlignMiddleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutAlignMiddleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutAlignMiddleIcon, "glaze-layout-align-middle-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutAlignBottomIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutAlignBottomIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutAlignBottomIcon, "glaze-layout-align-bottom-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutDistributeHorizontalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutDistributeHorizontalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutDistributeHorizontalIcon, "glaze-layout-distribute-horizontal-icon", never, {}, {}, never, never, true, never>;
}
export declare class LayoutDistributeVerticalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutDistributeVerticalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutDistributeVerticalIcon, "glaze-layout-distribute-vertical-icon", never, {}, {}, never, never, true, never>;
}
export declare class BorderRadiusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BorderRadiusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BorderRadiusIcon, "glaze-border-radius-icon", never, {}, {}, never, never, true, never>;
}
export declare class BorderAllIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BorderAllIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BorderAllIcon, "glaze-border-all-icon", never, {}, {}, never, never, true, never>;
}
export declare class BorderStyleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BorderStyleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BorderStyleIcon, "glaze-border-style-icon", never, {}, {}, never, never, true, never>;
}
export declare class BoxPaddingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoxPaddingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoxPaddingIcon, "glaze-box-padding-icon", never, {}, {}, never, never, true, never>;
}
export declare class BoxMarginIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoxMarginIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoxMarginIcon, "glaze-box-margin-icon", never, {}, {}, never, never, true, never>;
}
export declare class TextWrapIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextWrapIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextWrapIcon, "glaze-text-wrap-icon", never, {}, {}, never, never, true, never>;
}
export declare class TextResizeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextResizeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextResizeIcon, "glaze-text-resize-icon", never, {}, {}, never, never, true, never>;
}
export declare class TextColorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextColorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextColorIcon, "glaze-text-color-icon", never, {}, {}, never, never, true, never>;
}
export declare class TextPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextPlusIcon, "glaze-text-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class SubscriptIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SubscriptIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SubscriptIcon, "glaze-subscript-icon", never, {}, {}, never, never, true, never>;
}
export declare class SuperscriptIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SuperscriptIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SuperscriptIcon, "glaze-superscript-icon", never, {}, {}, never, never, true, never>;
}
export declare class H1Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<H1Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<H1Icon, "glaze-h-1-icon", never, {}, {}, never, never, true, never>;
}
export declare class H2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<H2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<H2Icon, "glaze-h-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class H3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<H3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<H3Icon, "glaze-h-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class LetterSpacingIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LetterSpacingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LetterSpacingIcon, "glaze-letter-spacing-icon", never, {}, {}, never, never, true, never>;
}
export declare class LineHeightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LineHeightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LineHeightIcon, "glaze-line-height-icon", never, {}, {}, never, never, true, never>;
}
export declare class PilcrowIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PilcrowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PilcrowIcon, "glaze-pilcrow-icon", never, {}, {}, never, never, true, never>;
}
export declare class BlockquoteIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BlockquoteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BlockquoteIcon, "glaze-blockquote-icon", never, {}, {}, never, never, true, never>;
}
export declare class ListLettersIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListLettersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListLettersIcon, "glaze-list-letters-icon", never, {}, {}, never, never, true, never>;
}
export declare class BaselineIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BaselineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BaselineIcon, "glaze-baseline-icon", never, {}, {}, never, never, true, never>;
}
export declare class KerningIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<KerningIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KerningIcon, "glaze-kerning-icon", never, {}, {}, never, never, true, never>;
}
export declare class PageBreakIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PageBreakIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PageBreakIcon, "glaze-page-break-icon", never, {}, {}, never, never, true, never>;
}
export declare class TableExportIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TableExportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TableExportIcon, "glaze-table-export-icon", never, {}, {}, never, never, true, never>;
}
export declare class TableImportIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TableImportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TableImportIcon, "glaze-table-import-icon", never, {}, {}, never, never, true, never>;
}
export declare class TableOptionsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TableOptionsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TableOptionsIcon, "glaze-table-options-icon", never, {}, {}, never, never, true, never>;
}
export declare class TableColumnIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TableColumnIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TableColumnIcon, "glaze-table-column-icon", never, {}, {}, never, never, true, never>;
}
export declare class TableRowIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TableRowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TableRowIcon, "glaze-table-row-icon", never, {}, {}, never, never, true, never>;
}
export declare class RowInsertBottomIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RowInsertBottomIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RowInsertBottomIcon, "glaze-row-insert-bottom-icon", never, {}, {}, never, never, true, never>;
}
export declare class ColumnInsertRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ColumnInsertRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ColumnInsertRightIcon, "glaze-column-insert-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class ColumnRemoveIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ColumnRemoveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ColumnRemoveIcon, "glaze-column-remove-icon", never, {}, {}, never, never, true, never>;
}
export declare class RowRemoveIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RowRemoveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RowRemoveIcon, "glaze-row-remove-icon", never, {}, {}, never, never, true, never>;
}
export declare class IconsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<IconsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IconsIcon, "glaze-icons-icon", never, {}, {}, never, never, true, never>;
}
export declare class PerspectiveIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PerspectiveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PerspectiveIcon, "glaze-perspective-icon", never, {}, {}, never, never, true, never>;
}
export declare class ShadowIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShadowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShadowIcon, "glaze-shadow-icon", never, {}, {}, never, never, true, never>;
}
export declare class Sticker2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Sticker2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Sticker2Icon, "glaze-sticker-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class SphereIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SphereIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SphereIcon, "glaze-sphere-icon", never, {}, {}, never, never, true, never>;
}
export declare class CylinderIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CylinderIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CylinderIcon, "glaze-cylinder-icon", never, {}, {}, never, never, true, never>;
}
export declare class PyramidIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PyramidIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PyramidIcon, "glaze-pyramid-icon", never, {}, {}, never, never, true, never>;
}
export declare class HexagonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HexagonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HexagonIcon, "glaze-hexagon-icon", never, {}, {}, never, never, true, never>;
}
export declare class PentagonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PentagonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PentagonIcon, "glaze-pentagon-icon", never, {}, {}, never, never, true, never>;
}
export declare class OctagonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<OctagonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OctagonIcon, "glaze-octagon-icon", never, {}, {}, never, never, true, never>;
}
export declare class TriangleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TriangleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TriangleIcon, "glaze-triangle-icon", never, {}, {}, never, never, true, never>;
}
export declare class OvalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<OvalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OvalIcon, "glaze-oval-icon", never, {}, {}, never, never, true, never>;
}
export declare class PolygonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PolygonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PolygonIcon, "glaze-polygon-icon", never, {}, {}, never, never, true, never>;
}
export declare class RectangleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RectangleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RectangleIcon, "glaze-rectangle-icon", never, {}, {}, never, never, true, never>;
}
export declare class VectorTriangleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VectorTriangleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VectorTriangleIcon, "glaze-vector-triangle-icon", never, {}, {}, never, never, true, never>;
}
export declare class LineIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LineIcon, "glaze-line-icon", never, {}, {}, never, never, true, never>;
}
export declare class SliceIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SliceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SliceIcon, "glaze-slice-icon", never, {}, {}, never, never, true, never>;
}
export declare class ScribbleIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScribbleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScribbleIcon, "glaze-scribble-icon", never, {}, {}, never, never, true, never>;
}
export declare class BackgroundIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BackgroundIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BackgroundIcon, "glaze-background-icon", never, {}, {}, never, never, true, never>;
}
export declare class TextureIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextureIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextureIcon, "glaze-texture-icon", never, {}, {}, never, never, true, never>;
}
export declare class RulerMeasure2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RulerMeasure2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RulerMeasure2Icon, "glaze-ruler-measure-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class BrushOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BrushOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BrushOffIcon, "glaze-brush-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class ColorSwatchOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ColorSwatchOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ColorSwatchOffIcon, "glaze-color-swatch-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class CropLandscapeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CropLandscapeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CropLandscapeIcon, "glaze-crop-landscape-icon", never, {}, {}, never, never, true, never>;
}
export declare class CropPortraitIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CropPortraitIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CropPortraitIcon, "glaze-crop-portrait-icon", never, {}, {}, never, never, true, never>;
}
export declare class SpacingHorizontalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SpacingHorizontalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SpacingHorizontalIcon, "glaze-spacing-horizontal-icon", never, {}, {}, never, never, true, never>;
}
export declare class SpacingVerticalIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SpacingVerticalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SpacingVerticalIcon, "glaze-spacing-vertical-icon", never, {}, {}, never, never, true, never>;
}
export declare class TextCaptionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextCaptionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextCaptionIcon, "glaze-text-caption-icon", never, {}, {}, never, never, true, never>;
}
export declare class TextSpellcheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextSpellcheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextSpellcheckIcon, "glaze-text-spellcheck-icon", never, {}, {}, never, never, true, never>;
}
export declare class TextDirectionRtlIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextDirectionRtlIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextDirectionRtlIcon, "glaze-text-direction-rtl-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartArcsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartArcsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartArcsIcon, "glaze-chart-arcs-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartAreaLineIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartAreaLineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartAreaLineIcon, "glaze-chart-area-line-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartColumnIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartColumnIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartColumnIcon, "glaze-chart-column-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartScatterIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartScatterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartScatterIcon, "glaze-chart-scatter-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartTreemapIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartTreemapIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartTreemapIcon, "glaze-chart-treemap-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartSankeyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartSankeyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartSankeyIcon, "glaze-chart-sankey-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartDonut3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartDonut3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartDonut3Icon, "glaze-chart-donut-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartPie3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartPie3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartPie3Icon, "glaze-chart-pie-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartPie4Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartPie4Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartPie4Icon, "glaze-chart-pie-4-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartInfographicIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartInfographicIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartInfographicIcon, "glaze-chart-infographic-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartCohortIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartCohortIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartCohortIcon, "glaze-chart-cohort-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartBarPopularIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartBarPopularIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartBarPopularIcon, "glaze-chart-bar-popular-icon", never, {}, {}, never, never, true, never>;
}
export declare class ChartCirclesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartCirclesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartCirclesIcon, "glaze-chart-circles-icon", never, {}, {}, never, never, true, never>;
}
export declare class TimelineEventIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TimelineEventIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TimelineEventIcon, "glaze-timeline-event-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReportSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReportSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReportSearchIcon, "glaze-report-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class SortAscendingLettersIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SortAscendingLettersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SortAscendingLettersIcon, "glaze-sort-ascending-letters-icon", never, {}, {}, never, never, true, never>;
}
export declare class SortDescendingLettersIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SortDescendingLettersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SortDescendingLettersIcon, "glaze-sort-descending-letters-icon", never, {}, {}, never, never, true, never>;
}
export declare class SortAscendingNumbersIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SortAscendingNumbersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SortAscendingNumbersIcon, "glaze-sort-ascending-numbers-icon", never, {}, {}, never, never, true, never>;
}
export declare class SortDescendingNumbersIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SortDescendingNumbersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SortDescendingNumbersIcon, "glaze-sort-descending-numbers-icon", never, {}, {}, never, never, true, never>;
}
export declare class SortAZIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SortAZIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SortAZIcon, "glaze-sort-a-z-icon", never, {}, {}, never, never, true, never>;
}
export declare class Sort09Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Sort09Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Sort09Icon, "glaze-sort-0-9-icon", never, {}, {}, never, never, true, never>;
}
export declare class TrendingUp2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrendingUp2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrendingUp2Icon, "glaze-trending-up-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class TrendingUp3Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrendingUp3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrendingUp3Icon, "glaze-trending-up-3-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowWaveRightUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowWaveRightUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowWaveRightUpIcon, "glaze-arrow-wave-right-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class RadarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RadarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RadarIcon, "glaze-radar-icon", never, {}, {}, never, never, true, never>;
}
export declare class AbacusOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AbacusOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AbacusOffIcon, "glaze-abacus-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class Settings2Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Settings2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Settings2Icon, "glaze-settings-2-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsAutomationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsAutomationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsAutomationIcon, "glaze-settings-automation-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsBoltIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsBoltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsBoltIcon, "glaze-settings-bolt-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsCheckIcon, "glaze-settings-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsUpIcon, "glaze-settings-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsOffIcon, "glaze-settings-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class AdjustmentsPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AdjustmentsPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AdjustmentsPlusIcon, "glaze-adjustments-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class AdjustmentsSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AdjustmentsSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AdjustmentsSearchIcon, "glaze-adjustments-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class AdjustmentsCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<AdjustmentsCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AdjustmentsCheckIcon, "glaze-adjustments-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class SwitchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SwitchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SwitchIcon, "glaze-switch-icon", never, {}, {}, never, never, true, never>;
}
export declare class HelpHexagonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HelpHexagonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HelpHexagonIcon, "glaze-help-hexagon-icon", never, {}, {}, never, never, true, never>;
}
export declare class InfoHexagonIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<InfoHexagonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InfoHexagonIcon, "glaze-info-hexagon-icon", never, {}, {}, never, never, true, never>;
}
export declare class KeyframesIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<KeyframesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KeyframesIcon, "glaze-keyframes-icon", never, {}, {}, never, never, true, never>;
}
export declare class ManualGearboxIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ManualGearboxIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ManualGearboxIcon, "glaze-manual-gearbox-icon", never, {}, {}, never, never, true, never>;
}
export declare class RotateDotIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RotateDotIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RotateDotIcon, "glaze-rotate-dot-icon", never, {}, {}, never, never, true, never>;
}
export declare class MinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MinusIcon, "glaze-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class SwipeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SwipeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SwipeIcon, "glaze-swipe-icon", never, {}, {}, never, never, true, never>;
}
export declare class WindowMaximizeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WindowMaximizeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WindowMaximizeIcon, "glaze-window-maximize-icon", never, {}, {}, never, never, true, never>;
}
export declare class WindowMinimizeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WindowMinimizeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WindowMinimizeIcon, "glaze-window-minimize-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleHalfIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleHalfIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleHalfIcon, "glaze-circle-half-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleOffIcon, "glaze-circle-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class SquareKeyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SquareKeyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SquareKeyIcon, "glaze-square-key-icon", never, {}, {}, never, never, true, never>;
}
export declare class PencilCheckIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PencilCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PencilCheckIcon, "glaze-pencil-check-icon", never, {}, {}, never, never, true, never>;
}
export declare class PencilXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PencilXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PencilXIcon, "glaze-pencil-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class PencilOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PencilOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PencilOffIcon, "glaze-pencil-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class PencilSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PencilSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PencilSearchIcon, "glaze-pencil-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class PencilStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<PencilStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PencilStarIcon, "glaze-pencil-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class RefreshOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<RefreshOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RefreshOffIcon, "glaze-refresh-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class Rotate360Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Rotate360Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Rotate360Icon, "glaze-rotate-360-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterAIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterAIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterAIcon, "glaze-circle-letter-a-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterBIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterBIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterBIcon, "glaze-circle-letter-b-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterCIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterCIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterCIcon, "glaze-circle-letter-c-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterDIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterDIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterDIcon, "glaze-circle-letter-d-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterEIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterEIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterEIcon, "glaze-circle-letter-e-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterFIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterFIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterFIcon, "glaze-circle-letter-f-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterGIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterGIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterGIcon, "glaze-circle-letter-g-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterHIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterHIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterHIcon, "glaze-circle-letter-h-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterIIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterIIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterIIcon, "glaze-circle-letter-i-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterJIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterJIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterJIcon, "glaze-circle-letter-j-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterKIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterKIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterKIcon, "glaze-circle-letter-k-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterLIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterLIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterLIcon, "glaze-circle-letter-l-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterMIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterMIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterMIcon, "glaze-circle-letter-m-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterNIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterNIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterNIcon, "glaze-circle-letter-n-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterOIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterOIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterOIcon, "glaze-circle-letter-o-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterPIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterPIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterPIcon, "glaze-circle-letter-p-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterQIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterQIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterQIcon, "glaze-circle-letter-q-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterRIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterRIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterRIcon, "glaze-circle-letter-r-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterSIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterSIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterSIcon, "glaze-circle-letter-s-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterTIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterTIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterTIcon, "glaze-circle-letter-t-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterUIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterUIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterUIcon, "glaze-circle-letter-u-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterVIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterVIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterVIcon, "glaze-circle-letter-v-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterWIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterWIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterWIcon, "glaze-circle-letter-w-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterXIcon, "glaze-circle-letter-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterYIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterYIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterYIcon, "glaze-circle-letter-y-icon", never, {}, {}, never, never, true, never>;
}
export declare class CircleLetterZIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleLetterZIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleLetterZIcon, "glaze-circle-letter-z-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowBigUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowBigUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowBigUpIcon, "glaze-arrow-big-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowBigDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowBigDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowBigDownIcon, "glaze-arrow-big-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowBigLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowBigLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowBigLeftIcon, "glaze-arrow-big-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class CornerLeftDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CornerLeftDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CornerLeftDownIcon, "glaze-corner-left-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class CornerLeftUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CornerLeftUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CornerLeftUpIcon, "glaze-corner-left-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class CornerRightDownIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CornerRightDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CornerRightDownIcon, "glaze-corner-right-down-icon", never, {}, {}, never, never, true, never>;
}
export declare class CornerRightUpIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<CornerRightUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CornerRightUpIcon, "glaze-corner-right-up-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeShareIcon, "glaze-home-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeStarIcon, "glaze-home-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeQuestionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeQuestionIcon, "glaze-home-question-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeStatsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeStatsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeStatsIcon, "glaze-home-stats-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeOffIcon, "glaze-home-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class HomeMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeMinusIcon, "glaze-home-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class HandFingerLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HandFingerLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HandFingerLeftIcon, "glaze-hand-finger-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class HandFingerRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<HandFingerRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HandFingerRightIcon, "glaze-hand-finger-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class SignLeftIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SignLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SignLeftIcon, "glaze-sign-left-icon", never, {}, {}, never, never, true, never>;
}
export declare class SignRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SignRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SignRightIcon, "glaze-sign-right-icon", never, {}, {}, never, never, true, never>;
}
export declare class VacuumCleanerIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<VacuumCleanerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VacuumCleanerIcon, "glaze-vacuum-cleaner-icon", never, {}, {}, never, never, true, never>;
}
export declare class TieIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TieIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TieIcon, "glaze-tie-icon", never, {}, {}, never, never, true, never>;
}
export declare class SwordIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SwordIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SwordIcon, "glaze-sword-icon", never, {}, {}, never, never, true, never>;
}
export declare class SwordsIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SwordsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SwordsIcon, "glaze-swords-icon", never, {}, {}, never, never, true, never>;
}
export declare class TrolleyIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrolleyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrolleyIcon, "glaze-trolley-icon", never, {}, {}, never, never, true, never>;
}
export declare class WheatIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WheatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WheatIcon, "glaze-wheat-icon", never, {}, {}, never, never, true, never>;
}
export declare class FilePercentIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilePercentIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilePercentIcon, "glaze-file-percent-icon", never, {}, {}, never, never, true, never>;
}
export declare class File3dIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<File3dIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<File3dIcon, "glaze-file-3d-icon", never, {}, {}, never, never, true, never>;
}
export declare class FileVectorIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileVectorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileVectorIcon, "glaze-file-vector-icon", never, {}, {}, never, never, true, never>;
}
export declare class NoteOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<NoteOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NoteOffIcon, "glaze-note-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class WallpaperIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<WallpaperIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WallpaperIcon, "glaze-wallpaper-icon", never, {}, {}, never, never, true, never>;
}
export declare class LockCodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockCodeIcon, "glaze-lock-code-icon", never, {}, {}, never, never, true, never>;
}
export declare class LockDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockDollarIcon, "glaze-lock-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class LockShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockShareIcon, "glaze-lock-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyePlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyePlusIcon, "glaze-eye-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeMinusIcon, "glaze-eye-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeStarIcon, "glaze-eye-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeQuestionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeQuestionIcon, "glaze-eye-question-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeDollarIcon, "glaze-eye-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class EyeBoltIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeBoltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeBoltIcon, "glaze-eye-bolt-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsPlusIcon, "glaze-settings-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsMinusIcon, "glaze-settings-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsXIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsXIcon, "glaze-settings-x-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsStarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsStarIcon, "glaze-settings-star-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsSearchIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsSearchIcon, "glaze-settings-search-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsHeartIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsHeartIcon, "glaze-settings-heart-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsCodeIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsCodeIcon, "glaze-settings-code-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsExclamationIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsExclamationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsExclamationIcon, "glaze-settings-exclamation-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsQuestionIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsQuestionIcon, "glaze-settings-question-icon", never, {}, {}, never, never, true, never>;
}
export declare class SettingsDollarIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsDollarIcon, "glaze-settings-dollar-icon", never, {}, {}, never, never, true, never>;
}
export declare class Signal5gIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Signal5gIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Signal5gIcon, "glaze-signal-5g-icon", never, {}, {}, never, never, true, never>;
}
export declare class Signal4gIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Signal4gIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Signal4gIcon, "glaze-signal-4g-icon", never, {}, {}, never, never, true, never>;
}
export declare class Signal3gIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Signal3gIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Signal3gIcon, "glaze-signal-3g-icon", never, {}, {}, never, never, true, never>;
}
export declare class SignalLteIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<SignalLteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SignalLteIcon, "glaze-signal-lte-icon", never, {}, {}, never, never, true, never>;
}
export declare class KeyboardOffIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<KeyboardOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KeyboardOffIcon, "glaze-keyboard-off-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellBoltIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellBoltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellBoltIcon, "glaze-bell-bolt-icon", never, {}, {}, never, never, true, never>;
}
export declare class BellShareIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellShareIcon, "glaze-bell-share-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoneybagPlusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoneybagPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoneybagPlusIcon, "glaze-moneybag-plus-icon", never, {}, {}, never, never, true, never>;
}
export declare class MoneybagMinusIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoneybagMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoneybagMinusIcon, "glaze-moneybag-minus-icon", never, {}, {}, never, never, true, never>;
}
export declare class ReceiptBitcoinIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReceiptBitcoinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReceiptBitcoinIcon, "glaze-receipt-bitcoin-icon", never, {}, {}, never, never, true, never>;
}
export declare class Percentage0Icon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<Percentage0Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Percentage0Icon, "glaze-percentage-0-icon", never, {}, {}, never, never, true, never>;
}
export declare class TagStarredIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<TagStarredIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TagStarredIcon, "glaze-tag-starred-icon", never, {}, {}, never, never, true, never>;
}
export declare class ArrowBigRightIcon extends GlazeTile {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowBigRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowBigRightIcon, "glaze-arrow-big-right-icon", never, {}, {}, never, never, true, never>;
}
