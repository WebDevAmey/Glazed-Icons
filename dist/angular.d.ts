import * as i0 from '@angular/core';
import type { InputSignal, Signal } from '@angular/core';
import type { SafeHtml } from '@angular/platform-browser';
import type { GlazeOptions, GlazeIconName } from './index';
type O<K extends keyof GlazeOptions> = InputSignal<GlazeOptions[K] | undefined>;
export declare class GlazeIconComponent {
  name: InputSignal<GlazeIconName>;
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
  static ɵfac: i0.ɵɵFactoryDeclaration<GlazeIconComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GlazeIconComponent, "glaze-icon-ng", never, { "name": { "alias": "name"; "required": true; "isSignal": true; }; "size": { "alias": "size"; "required": false; "isSignal": true; }; "hue": { "alias": "hue"; "required": false; "isSignal": true; }; "color": { "alias": "color"; "required": false; "isSignal": true; }; "ink": { "alias": "ink"; "required": false; "isSignal": true; }; "colors": { "alias": "colors"; "required": false; "isSignal": true; }; "radius": { "alias": "radius"; "required": false; "isSignal": true; }; "glyph": { "alias": "glyph"; "required": false; "isSignal": true; }; "gloss": { "alias": "gloss"; "required": false; "isSignal": true; }; "rim": { "alias": "rim"; "required": false; "isSignal": true; }; "rimStyle": { "alias": "rimStyle"; "required": false; "isSignal": true; }; "shadow": { "alias": "shadow"; "required": false; "isSignal": true; }; "stroke": { "alias": "stroke"; "required": false; "isSignal": true; }; "optical": { "alias": "optical"; "required": false; "isSignal": true; }; "finish": { "alias": "finish"; "required": false; "isSignal": true; }; "scheme": { "alias": "scheme"; "required": false; "isSignal": true; }; "title": { "alias": "title"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CodeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CodeIcon, "glaze-code-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TerminalIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TerminalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TerminalIcon, "glaze-terminal-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GitBranchIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitBranchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitBranchIcon, "glaze-git-branch-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GitPullRequestIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitPullRequestIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitPullRequestIcon, "glaze-git-pull-request-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GitCommitIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitCommitIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitCommitIcon, "glaze-git-commit-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BugIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BugIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BugIcon, "glaze-bug-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BracesIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BracesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BracesIcon, "glaze-braces-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ApiIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ApiIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ApiIcon, "glaze-api-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WebhookIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WebhookIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WebhookIcon, "glaze-webhook-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PackageIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PackageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PackageIcon, "glaze-package-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PuzzleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PuzzleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PuzzleIcon, "glaze-puzzle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FunctionIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FunctionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FunctionIcon, "glaze-function-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CubeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CubeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CubeIcon, "glaze-cube-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class StackIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<StackIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StackIcon, "glaze-stack-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BinaryTreeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BinaryTreeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BinaryTreeIcon, "glaze-binary-tree-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SitemapIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SitemapIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SitemapIcon, "glaze-sitemap-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DatabaseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseIcon, "glaze-database-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ServerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ServerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ServerIcon, "glaze-server-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CloudIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudIcon, "glaze-cloud-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CloudUploadIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudUploadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudUploadIcon, "glaze-cloud-upload-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CloudDownloadIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudDownloadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudDownloadIcon, "glaze-cloud-download-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CloudComputingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudComputingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudComputingIcon, "glaze-cloud-computing-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ContainerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ContainerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ContainerIcon, "glaze-container-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CpuIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CpuIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CpuIcon, "glaze-cpu-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlugIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlugIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlugIcon, "glaze-plug-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RefreshIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RefreshIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RefreshIcon, "glaze-refresh-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArchiveIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArchiveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArchiveIcon, "glaze-archive-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SparklesIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SparklesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SparklesIcon, "glaze-sparkles-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WandIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WandIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WandIcon, "glaze-wand-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BrainIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BrainIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BrainIcon, "glaze-brain-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RobotIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RobotIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RobotIcon, "glaze-robot-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MessageChatbotIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageChatbotIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageChatbotIcon, "glaze-message-chatbot-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AtomIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AtomIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AtomIcon, "glaze-atom-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BulbIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BulbIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BulbIcon, "glaze-bulb-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BoltIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoltIcon, "glaze-bolt-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FlameIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FlameIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlameIcon, "glaze-flame-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RocketIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RocketIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RocketIcon, "glaze-rocket-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShieldCheckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldCheckIcon, "glaze-shield-check-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShieldLockIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldLockIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldLockIcon, "glaze-shield-lock-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LockIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockIcon, "glaze-lock-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class KeyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<KeyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KeyIcon, "glaze-key-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FingerprintIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FingerprintIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FingerprintIcon, "glaze-fingerprint-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FaceIdIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FaceIdIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FaceIdIcon, "glaze-face-id-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class EyeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeIcon, "glaze-eye-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class EyeOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeOffIcon, "glaze-eye-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UserShieldIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserShieldIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserShieldIcon, "glaze-user-shield-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MailIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailIcon, "glaze-mail-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MailOpenedIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailOpenedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailOpenedIcon, "glaze-mail-opened-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SendIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SendIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SendIcon, "glaze-send-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class InboxIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<InboxIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InboxIcon, "glaze-inbox-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MessageIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageIcon, "glaze-message-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MessageCircleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageCircleIcon, "glaze-message-circle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MessagesIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessagesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessagesIcon, "glaze-messages-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PhoneIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhoneIcon, "glaze-phone-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class VideoIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<VideoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VideoIcon, "glaze-video-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MicrophoneIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MicrophoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MicrophoneIcon, "glaze-microphone-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AtIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AtIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AtIcon, "glaze-at-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShareIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShareIcon, "glaze-share-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BellIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellIcon, "glaze-bell-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BellRingingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellRingingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellRingingIcon, "glaze-bell-ringing-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AlarmIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlarmIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlarmIcon, "glaze-alarm-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ClockIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockIcon, "glaze-clock-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HourglassIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HourglassIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HourglassIcon, "glaze-hourglass-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CalendarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarIcon, "glaze-calendar-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CalendarEventIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarEventIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarEventIcon, "glaze-calendar-event-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AlertTriangleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlertTriangleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlertTriangleIcon, "glaze-alert-triangle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AlertCircleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlertCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlertCircleIcon, "glaze-alert-circle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class InfoCircleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<InfoCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InfoCircleIcon, "glaze-info-circle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CircleCheckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleCheckIcon, "glaze-circle-check-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CircleXIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleXIcon, "glaze-circle-x-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HelpCircleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HelpCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HelpCircleIcon, "glaze-help-circle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChartPieIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartPieIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartPieIcon, "glaze-chart-pie-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChartBarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartBarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartBarIcon, "glaze-chart-bar-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChartLineIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartLineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartLineIcon, "glaze-chart-line-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChartDonutIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartDonutIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartDonutIcon, "glaze-chart-donut-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChartAreaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartAreaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartAreaIcon, "glaze-chart-area-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChartCandleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartCandleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartCandleIcon, "glaze-chart-candle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TrendingUpIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrendingUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrendingUpIcon, "glaze-trending-up-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TrendingDownIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrendingDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrendingDownIcon, "glaze-trending-down-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GaugeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GaugeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GaugeIcon, "glaze-gauge-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DashboardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DashboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DashboardIcon, "glaze-dashboard-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TargetIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TargetIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TargetIcon, "glaze-target-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PresentationIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PresentationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PresentationIcon, "glaze-presentation-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PhotoIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoIcon, "glaze-photo-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CameraIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CameraIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CameraIcon, "glaze-camera-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlayerPlayIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerPlayIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerPlayIcon, "glaze-player-play-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlayerPauseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerPauseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerPauseIcon, "glaze-player-pause-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlayerSkipForwardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerSkipForwardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerSkipForwardIcon, "glaze-player-skip-forward-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MusicIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MusicIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MusicIcon, "glaze-music-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HeadphonesIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeadphonesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeadphonesIcon, "glaze-headphones-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class VolumeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<VolumeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VolumeIcon, "glaze-volume-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WaveformIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WaveformIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WaveformIcon, "glaze-waveform-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MovieIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MovieIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MovieIcon, "glaze-movie-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceGamepadIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceGamepadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceGamepadIcon, "glaze-device-gamepad-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DiscIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DiscIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DiscIcon, "glaze-disc-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileIcon, "glaze-file-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileTextIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTextIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTextIcon, "glaze-file-text-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileCodeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileCodeIcon, "glaze-file-code-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileCheckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileCheckIcon, "glaze-file-check-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileAnalyticsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileAnalyticsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileAnalyticsIcon, "glaze-file-analytics-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileInvoiceIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileInvoiceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileInvoiceIcon, "glaze-file-invoice-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FolderIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderIcon, "glaze-folder-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FoldersIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FoldersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FoldersIcon, "glaze-folders-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ClipboardCheckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClipboardCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClipboardCheckIcon, "glaze-clipboard-check-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BookIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookIcon, "glaze-book-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BookmarkIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookmarkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookmarkIcon, "glaze-bookmark-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CopyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CopyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CopyIcon, "glaze-copy-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TrashIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrashIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrashIcon, "glaze-trash-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PaletteIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PaletteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PaletteIcon, "glaze-palette-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BrushIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BrushIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BrushIcon, "glaze-brush-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PencilIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PencilIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PencilIcon, "glaze-pencil-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BallpenIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallpenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallpenIcon, "glaze-ballpen-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CropIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CropIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CropIcon, "glaze-crop-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArtboardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArtboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArtboardIcon, "glaze-artboard-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LayoutGridIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutGridIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutGridIcon, "glaze-layout-grid-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LayoutDashboardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutDashboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutDashboardIcon, "glaze-layout-dashboard-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LayoutSidebarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutSidebarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutSidebarIcon, "glaze-layout-sidebar-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ColorSwatchIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ColorSwatchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ColorSwatchIcon, "glaze-color-swatch-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class VectorIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<VectorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VectorIcon, "glaze-vector-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TypographyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TypographyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TypographyIcon, "glaze-typography-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FocusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FocusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FocusIcon, "glaze-focus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HomeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HomeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HomeIcon, "glaze-home-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SearchIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SearchIcon, "glaze-search-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CompassIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CompassIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CompassIcon, "glaze-compass-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MapIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapIcon, "glaze-map-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MapPinIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinIcon, "glaze-map-pin-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class NavigationIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<NavigationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NavigationIcon, "glaze-navigation-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WorldIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldIcon, "glaze-world-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LinkIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LinkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LinkIcon, "glaze-link-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ExternalLinkIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ExternalLinkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ExternalLinkIcon, "glaze-external-link-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UploadIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UploadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UploadIcon, "glaze-upload-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DownloadIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DownloadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DownloadIcon, "glaze-download-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArrowUpRightIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowUpRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowUpRightIcon, "glaze-arrow-up-right-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MaximizeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MaximizeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MaximizeIcon, "glaze-maximize-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArrowsDiagonalIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsDiagonalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsDiagonalIcon, "glaze-arrows-diagonal-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SettingsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SettingsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SettingsIcon, "glaze-settings-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AdjustmentsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AdjustmentsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AdjustmentsIcon, "glaze-adjustments-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FilterIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilterIcon, "glaze-filter-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ToggleRightIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ToggleRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ToggleRightIcon, "glaze-toggle-right-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AppsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AppsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AppsIcon, "glaze-apps-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MenuIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MenuIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MenuIcon, "glaze-menu-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DotsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DotsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DotsIcon, "glaze-dots-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlusIcon, "glaze-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CheckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CheckIcon, "glaze-check-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class XIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<XIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<XIcon, "glaze-x-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CirclePlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CirclePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CirclePlusIcon, "glaze-circle-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TagIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TagIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TagIcon, "glaze-tag-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class StarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<StarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StarIcon, "glaze-star-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HeartIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartIcon, "glaze-heart-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ThumbUpIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ThumbUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ThumbUpIcon, "glaze-thumb-up-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PinIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PinIcon, "glaze-pin-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShoppingCartIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingCartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingCartIcon, "glaze-shopping-cart-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BasketIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BasketIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BasketIcon, "glaze-basket-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CreditCardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CreditCardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CreditCardIcon, "glaze-credit-card-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WalletIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WalletIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WalletIcon, "glaze-wallet-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CashIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CashIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CashIcon, "glaze-cash-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CoinIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoinIcon, "glaze-coin-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ReceiptIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReceiptIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReceiptIcon, "glaze-receipt-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GiftIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GiftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GiftIcon, "glaze-gift-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DiscountIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DiscountIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DiscountIcon, "glaze-discount-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TruckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TruckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TruckIcon, "glaze-truck-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BuildingStoreIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingStoreIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingStoreIcon, "glaze-building-store-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TrophyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrophyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrophyIcon, "glaze-trophy-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AwardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AwardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AwardIcon, "glaze-award-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SunIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunIcon, "glaze-sun-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MoonIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoonIcon, "glaze-moon-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CloudRainIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudRainIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudRainIcon, "glaze-cloud-rain-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DropletIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DropletIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DropletIcon, "glaze-droplet-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LeafIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LeafIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LeafIcon, "glaze-leaf-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SeedlingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SeedlingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SeedlingIcon, "glaze-seedling-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FlowerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FlowerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlowerIcon, "glaze-flower-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MountainIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MountainIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MountainIcon, "glaze-mountain-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WindIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WindIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WindIcon, "glaze-wind-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SnowflakeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SnowflakeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SnowflakeIcon, "glaze-snowflake-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PawIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PawIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PawIcon, "glaze-paw-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ButterflyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ButterflyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ButterflyIcon, "glaze-butterfly-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UserIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserIcon, "glaze-user-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UsersIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UsersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UsersIcon, "glaze-users-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UserPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserPlusIcon, "glaze-user-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UserCircleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserCircleIcon, "glaze-user-circle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MoodSmileIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodSmileIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodSmileIcon, "glaze-mood-smile-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MoodHappyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodHappyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodHappyIcon, "glaze-mood-happy-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ConfettiIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ConfettiIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ConfettiIcon, "glaze-confetti-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceDesktopIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceDesktopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceDesktopIcon, "glaze-device-desktop-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceLaptopIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceLaptopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceLaptopIcon, "glaze-device-laptop-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceMobileIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceMobileIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceMobileIcon, "glaze-device-mobile-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceTabletIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceTabletIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceTabletIcon, "glaze-device-tablet-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceWatchIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceWatchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceWatchIcon, "glaze-device-watch-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class KeyboardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<KeyboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KeyboardIcon, "glaze-keyboard-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MouseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MouseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MouseIcon, "glaze-mouse-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BatteryIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BatteryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BatteryIcon, "glaze-battery-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WifiIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WifiIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WifiIcon, "glaze-wifi-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BluetoothIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BluetoothIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BluetoothIcon, "glaze-bluetooth-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PrinterIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PrinterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PrinterIcon, "glaze-printer-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CoffeeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoffeeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoffeeIcon, "glaze-coffee-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UmbrellaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UmbrellaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UmbrellaIcon, "glaze-umbrella-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CookieIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CookieIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CookieIcon, "glaze-cookie-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PizzaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PizzaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PizzaIcon, "glaze-pizza-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BikeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BikeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BikeIcon, "glaze-bike-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CarIcon, "glaze-car-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlaneIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlaneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlaneIcon, "glaze-plane-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BedIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BedIcon, "glaze-bed-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SofaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SofaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SofaIcon, "glaze-sofa-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ScissorsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScissorsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScissorsIcon, "glaze-scissors-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PaperclipIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PaperclipIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PaperclipIcon, "glaze-paperclip-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BriefcaseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BriefcaseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BriefcaseIcon, "glaze-briefcase-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CalculatorIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalculatorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalculatorIcon, "glaze-calculator-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FlaskIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FlaskIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlaskIcon, "glaze-flask-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TicketIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TicketIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TicketIcon, "glaze-ticket-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FlagIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FlagIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlagIcon, "glaze-flag-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CampfireIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CampfireIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CampfireIcon, "glaze-campfire-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AppleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AppleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AppleIcon, "glaze-apple-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShirtIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShirtIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShirtIcon, "glaze-shirt-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PillIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PillIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PillIcon, "glaze-pill-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FanIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FanIcon, "glaze-fan-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class StrataIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<StrataIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StrataIcon, "glaze-strata-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PinchIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PinchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PinchIcon, "glaze-pinch-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PinwheelIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PinwheelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PinwheelIcon, "glaze-pinwheel-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HalvesIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HalvesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HalvesIcon, "glaze-halves-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArchesIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArchesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArchesIcon, "glaze-arches-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SparkleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SparkleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SparkleIcon, "glaze-sparkle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BowlIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BowlIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BowlIcon, "glaze-bowl-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class OpenBookIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<OpenBookIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OpenBookIcon, "glaze-open-book-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RippleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RippleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RippleIcon, "glaze-ripple-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DoorwayIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DoorwayIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DoorwayIcon, "glaze-doorway-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SunburstIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunburstIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunburstIcon, "glaze-sunburst-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CrescentsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CrescentsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CrescentsIcon, "glaze-crescents-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CloverIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloverIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloverIcon, "glaze-clover-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PeaksIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PeaksIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PeaksIcon, "glaze-peaks-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TideIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TideIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TideIcon, "glaze-tide-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class VortexIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<VortexIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VortexIcon, "glaze-vortex-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChaliceIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChaliceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChaliceIcon, "glaze-chalice-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SproutIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SproutIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SproutIcon, "glaze-sprout-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RainbowIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RainbowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RainbowIcon, "glaze-rainbow-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class QuatrefoilIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<QuatrefoilIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<QuatrefoilIcon, "glaze-quatrefoil-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TurnIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TurnIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TurnIcon, "glaze-turn-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CubicIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CubicIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CubicIcon, "glaze-cubic-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MirrorIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MirrorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MirrorIcon, "glaze-mirror-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BloomIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BloomIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BloomIcon, "glaze-bloom-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LodestarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LodestarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LodestarIcon, "glaze-lodestar-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class VennIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<VennIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VennIcon, "glaze-venn-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HorizonIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HorizonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HorizonIcon, "glaze-horizon-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GazeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GazeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GazeIcon, "glaze-gaze-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PillarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PillarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PillarIcon, "glaze-pillar-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GroveIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GroveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GroveIcon, "glaze-grove-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PhasesIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhasesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhasesIcon, "glaze-phases-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SlopeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SlopeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SlopeIcon, "glaze-slope-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WindowIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WindowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WindowIcon, "glaze-window-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GustIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GustIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GustIcon, "glaze-gust-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LotusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LotusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LotusIcon, "glaze-lotus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class StairsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<StairsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StairsIcon, "glaze-stairs-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class OrbitIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<OrbitIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OrbitIcon, "glaze-orbit-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PetalsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PetalsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PetalsIcon, "glaze-petals-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SeedIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SeedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SeedIcon, "glaze-seed-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class EclipseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<EclipseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EclipseIcon, "glaze-eclipse-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MosaicIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MosaicIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MosaicIcon, "glaze-mosaic-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CairnIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CairnIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CairnIcon, "glaze-cairn-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CometIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CometIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CometIcon, "glaze-comet-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PrismIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PrismIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PrismIcon, "glaze-prism-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HiveIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HiveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HiveIcon, "glaze-hive-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DewIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DewIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DewIcon, "glaze-dew-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class NautilusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<NautilusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NautilusIcon, "glaze-nautilus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AscendIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AscendIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AscendIcon, "glaze-ascend-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class OctagramIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<OctagramIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OctagramIcon, "glaze-octagram-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AqueductIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AqueductIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AqueductIcon, "glaze-aqueduct-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MeanderIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MeanderIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MeanderIcon, "glaze-meander-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WeaveIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WeaveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WeaveIcon, "glaze-weave-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TunnelIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TunnelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TunnelIcon, "glaze-tunnel-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LatticeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LatticeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LatticeIcon, "glaze-lattice-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CadenceIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CadenceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CadenceIcon, "glaze-cadence-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FacetsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FacetsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FacetsIcon, "glaze-facets-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TiersIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TiersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TiersIcon, "glaze-tiers-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BubblesIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BubblesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BubblesIcon, "glaze-bubbles-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class KeystoneIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<KeystoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KeystoneIcon, "glaze-keystone-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AsterIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AsterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AsterIcon, "glaze-aster-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BegoniaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BegoniaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BegoniaIcon, "glaze-begonia-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BluebellIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BluebellIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BluebellIcon, "glaze-bluebell-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ButterflyPeaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ButterflyPeaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ButterflyPeaIcon, "glaze-butterfly-pea-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CamelliaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CamelliaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CamelliaIcon, "glaze-camellia-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CarnationIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CarnationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CarnationIcon, "glaze-carnation-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChampaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChampaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChampaIcon, "glaze-champa-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChrysanthemumIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChrysanthemumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChrysanthemumIcon, "glaze-chrysanthemum-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CornflowerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CornflowerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CornflowerIcon, "glaze-cornflower-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CosmosIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CosmosIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CosmosIcon, "glaze-cosmos-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CrocusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CrocusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CrocusIcon, "glaze-crocus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DahliaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DahliaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DahliaIcon, "glaze-dahlia-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ForgetMeNotIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ForgetMeNotIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ForgetMeNotIcon, "glaze-forget-me-not-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FrangipaniIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FrangipaniIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FrangipaniIcon, "glaze-frangipani-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GeraniumIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GeraniumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GeraniumIcon, "glaze-geranium-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GerberaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GerberaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GerberaIcon, "glaze-gerbera-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GulmoharIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GulmoharIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GulmoharIcon, "glaze-gulmohar-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HibiscusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HibiscusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HibiscusIcon, "glaze-hibiscus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class IrisIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<IrisIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IrisIcon, "glaze-iris-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class JasmineIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<JasmineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<JasmineIcon, "glaze-jasmine-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class KamalIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<KamalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KamalIcon, "glaze-kamal-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class KolamIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<KolamIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KolamIcon, "glaze-kolam-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LantanaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LantanaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LantanaIcon, "glaze-lantana-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LilyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LilyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LilyIcon, "glaze-lily-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MagnoliaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MagnoliaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MagnoliaIcon, "glaze-magnolia-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MallowIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MallowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MallowIcon, "glaze-mallow-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MandalaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MandalaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MandalaIcon, "glaze-mandala-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MarigoldIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MarigoldIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MarigoldIcon, "glaze-marigold-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MarshMarigoldIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MarshMarigoldIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MarshMarigoldIcon, "glaze-marsh-marigold-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MograIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MograIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MograIcon, "glaze-mogra-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class OrchidIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<OrchidIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OrchidIcon, "glaze-orchid-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class OxalisIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<OxalisIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OxalisIcon, "glaze-oxalis-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PansyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PansyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PansyIcon, "glaze-pansy-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PeonyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PeonyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PeonyIcon, "glaze-peony-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PeriwinkleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PeriwinkleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PeriwinkleIcon, "glaze-periwinkle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PhloxIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhloxIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhloxIcon, "glaze-phlox-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PinwheelBloomIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PinwheelBloomIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PinwheelBloomIcon, "glaze-pinwheel-bloom-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlumeriaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlumeriaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlumeriaIcon, "glaze-plumeria-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PoppyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PoppyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PoppyIcon, "glaze-poppy-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PrimroseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PrimroseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PrimroseIcon, "glaze-primrose-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RangoliIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RangoliIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RangoliIcon, "glaze-rangoli-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RanunculusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RanunculusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RanunculusIcon, "glaze-ranunculus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SakuraIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SakuraIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SakuraIcon, "glaze-sakura-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShamrockIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShamrockIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShamrockIcon, "glaze-shamrock-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class StarJasmineIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<StarJasmineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StarJasmineIcon, "glaze-star-jasmine-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SunflowerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunflowerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunflowerIcon, "glaze-sunflower-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WaterlilyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WaterlilyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WaterlilyIcon, "glaze-waterlily-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ZinniaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZinniaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZinniaIcon, "glaze-zinnia-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DaisyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DaisyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DaisyIcon, "glaze-daisy-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RoseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RoseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RoseIcon, "glaze-rose-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TulipIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TulipIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TulipIcon, "glaze-tulip-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DaffodilIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DaffodilIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DaffodilIcon, "glaze-daffodil-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AnemoneIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AnemoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AnemoneIcon, "glaze-anemone-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class EdelweissIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<EdelweissIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EdelweissIcon, "glaze-edelweiss-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PassionflowerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PassionflowerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PassionflowerIcon, "glaze-passionflower-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ProteaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ProteaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ProteaIcon, "glaze-protea-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ClematisIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClematisIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClematisIcon, "glaze-clematis-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HydrangeaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HydrangeaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HydrangeaIcon, "glaze-hydrangea-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AlliumIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlliumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlliumIcon, "glaze-allium-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MorningGloryIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MorningGloryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MorningGloryIcon, "glaze-morning-glory-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SnowdropIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SnowdropIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SnowdropIcon, "glaze-snowdrop-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LavenderIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LavenderIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LavenderIcon, "glaze-lavender-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AzaleaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AzaleaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AzaleaIcon, "glaze-azalea-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ParijatIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ParijatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ParijatIcon, "glaze-parijat-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class KadambaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<KadambaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KadambaIcon, "glaze-kadamba-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ButtercupIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ButtercupIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ButtercupIcon, "glaze-buttercup-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BorageIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BorageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BorageIcon, "glaze-borage-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ThistleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ThistleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ThistleIcon, "glaze-thistle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
