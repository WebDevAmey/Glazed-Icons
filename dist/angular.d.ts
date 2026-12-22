import * as i0 from '@angular/core';
import type { InputSignal, Signal } from '@angular/core';
import type { SafeHtml } from '@angular/platform-browser';
import type { GlazeOptions, GlazeIconName } from './index.js';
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
  title: InputSignal<string | undefined>;
  protected html: Signal<SafeHtml>;
  static ɵfac: i0.ɵɵFactoryDeclaration<GlazeTile, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GlazeTile, "glaze-tile-ng", never, { "size": { "alias": "size"; "required": false; "isSignal": true; }; "hue": { "alias": "hue"; "required": false; "isSignal": true; }; "color": { "alias": "color"; "required": false; "isSignal": true; }; "ink": { "alias": "ink"; "required": false; "isSignal": true; }; "colors": { "alias": "colors"; "required": false; "isSignal": true; }; "radius": { "alias": "radius"; "required": false; "isSignal": true; }; "glyph": { "alias": "glyph"; "required": false; "isSignal": true; }; "gloss": { "alias": "gloss"; "required": false; "isSignal": true; }; "rim": { "alias": "rim"; "required": false; "isSignal": true; }; "rimStyle": { "alias": "rimStyle"; "required": false; "isSignal": true; }; "shadow": { "alias": "shadow"; "required": false; "isSignal": true; }; "stroke": { "alias": "stroke"; "required": false; "isSignal": true; }; "optical": { "alias": "optical"; "required": false; "isSignal": true; }; "finish": { "alias": "finish"; "required": false; "isSignal": true; }; "scheme": { "alias": "scheme"; "required": false; "isSignal": true; }; "title": { "alias": "title"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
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
