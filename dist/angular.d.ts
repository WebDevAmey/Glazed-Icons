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
export declare class UserCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserCogIcon, "glaze-user-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AdjustmentsHorizontalIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AdjustmentsHorizontalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AdjustmentsHorizontalIcon, "glaze-adjustments-horizontal-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ToggleLeftIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ToggleLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ToggleLeftIcon, "glaze-toggle-left-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SunMoonIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunMoonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunMoonIcon, "glaze-sun-moon-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LanguageIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LanguageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LanguageIcon, "glaze-language-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BellCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellCogIcon, "glaze-bell-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BellOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellOffIcon, "glaze-bell-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LockCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockCogIcon, "glaze-lock-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShieldCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldCogIcon, "glaze-shield-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShieldHalfIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldHalfIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldHalfIcon, "glaze-shield-half-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DatabaseCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseCogIcon, "glaze-database-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceDesktopCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceDesktopCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceDesktopCogIcon, "glaze-device-desktop-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BrightnessIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BrightnessIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BrightnessIcon, "glaze-brightness-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BrightnessUpIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BrightnessUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BrightnessUpIcon, "glaze-brightness-up-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BrightnessDownIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BrightnessDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BrightnessDownIcon, "glaze-brightness-down-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlugConnectedIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlugConnectedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlugConnectedIcon, "glaze-plug-connected-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BuildingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingIcon, "glaze-building-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WorldCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldCogIcon, "glaze-world-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ClockCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockCogIcon, "glaze-clock-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CalendarCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarCogIcon, "glaze-calendar-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MailCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailCogIcon, "glaze-mail-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MessageCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageCogIcon, "glaze-message-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileSettingsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileSettingsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileSettingsIcon, "glaze-file-settings-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CloudCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudCogIcon, "glaze-cloud-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ServerCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ServerCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ServerCogIcon, "glaze-server-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ToolIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ToolIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ToolIcon, "glaze-tool-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ToolsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ToolsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ToolsIcon, "glaze-tools-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HistoryIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HistoryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HistoryIcon, "glaze-history-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DatabaseExportIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseExportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseExportIcon, "glaze-database-export-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DatabaseImportIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseImportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseImportIcon, "glaze-database-import-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RestoreIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RestoreIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RestoreIcon, "glaze-restore-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PowerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PowerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PowerIcon, "glaze-power-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class EyeCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeCogIcon, "glaze-eye-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class IncognitoIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<IncognitoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IncognitoIcon, "glaze-incognito-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FilterCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilterCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilterCogIcon, "glaze-filter-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class NotificationIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<NotificationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NotificationIcon, "glaze-notification-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceMobileVibrationIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceMobileVibrationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceMobileVibrationIcon, "glaze-device-mobile-vibration-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CommandIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CommandIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CommandIcon, "glaze-command-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WifiOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WifiOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WifiOffIcon, "glaze-wifi-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BluetoothOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BluetoothOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BluetoothOffIcon, "glaze-bluetooth-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MapPinOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinOffIcon, "glaze-map-pin-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UsersGroupIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UsersGroupIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UsersGroupIcon, "glaze-users-group-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ApiAppIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ApiAppIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ApiAppIcon, "glaze-api-app-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ReceiptTaxIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReceiptTaxIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReceiptTaxIcon, "glaze-receipt-tax-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SignInIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SignInIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SignInIcon, "glaze-sign-in-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SignOutIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SignOutIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SignOutIcon, "glaze-sign-out-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UserCheckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserCheckIcon, "glaze-user-check-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UserXIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserXIcon, "glaze-user-x-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UserMinusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserMinusIcon, "glaze-user-minus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UserEditIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserEditIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserEditIcon, "glaze-user-edit-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UserQuestionIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserQuestionIcon, "glaze-user-question-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UsersPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UsersPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UsersPlusIcon, "glaze-users-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class IdIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<IdIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IdIcon, "glaze-id-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class IdBadgeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<IdBadgeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IdBadgeIcon, "glaze-id-badge-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LockOpenIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockOpenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockOpenIcon, "glaze-lock-open-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LockPasswordIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockPasswordIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockPasswordIcon, "glaze-lock-password-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LockAccessIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LockAccessIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LockAccessIcon, "glaze-lock-access-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ForgotPasswordIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ForgotPasswordIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ForgotPasswordIcon, "glaze-forgot-password-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PasswordIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PasswordIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PasswordIcon, "glaze-password-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TwoFactorIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TwoFactorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TwoFactorIcon, "glaze-two-factor-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SmsCodeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SmsCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SmsCodeIcon, "glaze-sms-code-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MailCheckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailCheckIcon, "glaze-mail-check-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MagicLinkIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MagicLinkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MagicLinkIcon, "glaze-magic-link-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class QrcodeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<QrcodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<QrcodeIcon, "glaze-qrcode-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ScanIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScanIcon, "glaze-scan-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UserScanIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserScanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserScanIcon, "glaze-user-scan-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FingerprintScanIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FingerprintScanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FingerprintScanIcon, "glaze-fingerprint-scan-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class VerifiedBadgeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<VerifiedBadgeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VerifiedBadgeIcon, "glaze-verified-badge-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShieldXIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShieldXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShieldXIcon, "glaze-shield-x-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DevicesIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DevicesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DevicesIcon, "glaze-devices-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BanIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BanIcon, "glaze-ban-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DoorIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DoorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DoorIcon, "glaze-door-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DoorExitIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DoorExitIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DoorExitIcon, "glaze-door-exit-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class KeyOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<KeyOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KeyOffIcon, "glaze-key-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShoppingBagIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingBagIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingBagIcon, "glaze-shopping-bag-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShoppingCartPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingCartPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingCartPlusIcon, "glaze-shopping-cart-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShoppingCartCheckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingCartCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingCartCheckIcon, "glaze-shopping-cart-check-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShoppingCartXIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingCartXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingCartXIcon, "glaze-shopping-cart-x-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShoppingCartOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingCartOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingCartOffIcon, "glaze-shopping-cart-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TagsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TagsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TagsIcon, "glaze-tags-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ReceiptRefundIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReceiptRefundIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReceiptRefundIcon, "glaze-receipt-refund-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GiftCardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GiftCardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GiftCardIcon, "glaze-gift-card-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TruckDeliveryIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TruckDeliveryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TruckDeliveryIcon, "glaze-truck-delivery-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TruckReturnIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TruckReturnIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TruckReturnIcon, "glaze-truck-return-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PackageExportIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PackageExportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PackageExportIcon, "glaze-package-export-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PackageImportIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PackageImportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PackageImportIcon, "glaze-package-import-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BarcodeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BarcodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BarcodeIcon, "glaze-barcode-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SortDescendingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SortDescendingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SortDescendingIcon, "glaze-sort-descending-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RosetteIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RosetteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RosetteIcon, "glaze-rosette-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BoxIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoxIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoxIcon, "glaze-box-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BuildingWarehouseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingWarehouseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingWarehouseIcon, "glaze-building-warehouse-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PercentageIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PercentageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PercentageIcon, "glaze-percentage-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CurrencyDollarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyDollarIcon, "glaze-currency-dollar-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CurrencyEuroIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyEuroIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyEuroIcon, "glaze-currency-euro-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CurrencyPoundIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyPoundIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyPoundIcon, "glaze-currency-pound-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CurrencyYenIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyYenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyYenIcon, "glaze-currency-yen-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CurrencyRupeeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyRupeeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyRupeeIcon, "glaze-currency-rupee-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShoppingBagCheckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoppingBagCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoppingBagCheckIcon, "glaze-shopping-bag-check-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TicketOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TicketOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TicketOffIcon, "glaze-ticket-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CartArrowDownIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CartArrowDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CartArrowDownIcon, "glaze-cart-arrow-down-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ClipboardListIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClipboardListIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClipboardListIcon, "glaze-clipboard-list-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ScaleOutlineIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScaleOutlineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScaleOutlineIcon, "glaze-scale-outline-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CouponIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CouponIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CouponIcon, "glaze-coupon-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PaperBagIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PaperBagIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PaperBagIcon, "glaze-paper-bag-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BikeDeliveryIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BikeDeliveryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BikeDeliveryIcon, "glaze-bike-delivery-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class StarHalfIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<StarHalfIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StarHalfIcon, "glaze-star-half-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class StarsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<StarsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StarsIcon, "glaze-stars-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ThumbDownIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ThumbDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ThumbDownIcon, "glaze-thumb-down-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HeartPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartPlusIcon, "glaze-heart-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BasketCheckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BasketCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BasketCheckIcon, "glaze-basket-check-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ScanEyeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScanEyeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScanEyeIcon, "glaze-scan-eye-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CubeSendIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CubeSendIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CubeSendIcon, "glaze-cube-send-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CalendarDollarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarDollarIcon, "glaze-calendar-dollar-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CrownIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CrownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CrownIcon, "glaze-crown-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DiamondIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DiamondIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DiamondIcon, "glaze-diamond-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BuildingBankIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingBankIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingBankIcon, "glaze-building-bank-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PigMoneyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PigMoneyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PigMoneyIcon, "glaze-pig-money-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ReportMoneyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReportMoneyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReportMoneyIcon, "glaze-report-money-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MoneybagIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoneybagIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoneybagIcon, "glaze-moneybag-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CashBanknoteIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CashBanknoteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CashBanknoteIcon, "glaze-cash-banknote-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CoinsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoinsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoinsIcon, "glaze-coins-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TransferIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TransferIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TransferIcon, "glaze-transfer-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArrowsExchangeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsExchangeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsExchangeIcon, "glaze-arrows-exchange-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BusinessplanIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BusinessplanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BusinessplanIcon, "glaze-businessplan-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChartArrowsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartArrowsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartArrowsIcon, "glaze-chart-arrows-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SafeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SafeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SafeIcon, "glaze-safe-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CurrencyBitcoinIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyBitcoinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyBitcoinIcon, "glaze-currency-bitcoin-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CurrencyEthereumIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrencyEthereumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrencyEthereumIcon, "glaze-currency-ethereum-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CashRegisterIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CashRegisterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CashRegisterIcon, "glaze-cash-register-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CreditCardPayIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CreditCardPayIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CreditCardPayIcon, "glaze-credit-card-pay-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CreditCardRefundIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CreditCardRefundIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CreditCardRefundIcon, "glaze-credit-card-refund-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Receipt2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Receipt2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Receipt2Icon, "glaze-receipt-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class InvoiceDollarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<InvoiceDollarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InvoiceDollarIcon, "glaze-invoice-dollar-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WalletOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WalletOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WalletOffIcon, "glaze-wallet-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChartPie2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartPie2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartPie2Icon, "glaze-chart-pie-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ScaleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScaleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScaleIcon, "glaze-scale-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CashOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CashOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CashOffIcon, "glaze-cash-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MobilePayIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MobilePayIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MobilePayIcon, "glaze-mobile-pay-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ContractIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ContractIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ContractIcon, "glaze-contract-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PennantIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PennantIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PennantIcon, "glaze-pennant-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AuditIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AuditIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AuditIcon, "glaze-audit-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CashMoveIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CashMoveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CashMoveIcon, "glaze-cash-move-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CashPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CashPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CashPlusIcon, "glaze-cash-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CashMinusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CashMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CashMinusIcon, "glaze-cash-minus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BitcoinIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BitcoinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BitcoinIcon, "glaze-bitcoin-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CoinEuroIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoinEuroIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoinEuroIcon, "glaze-coin-euro-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CoinPoundIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoinPoundIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoinPoundIcon, "glaze-coin-pound-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CoinYenIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoinYenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoinYenIcon, "glaze-coin-yen-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CoinRupeeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CoinRupeeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CoinRupeeIcon, "glaze-coin-rupee-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ContactlessIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ContactlessIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ContactlessIcon, "glaze-contactless-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PackagesIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PackagesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PackagesIcon, "glaze-packages-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HashIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HashIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HashIcon, "glaze-hash-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChecksIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChecksIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChecksIcon, "glaze-checks-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MessageReplyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageReplyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageReplyIcon, "glaze-message-reply-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MessageForwardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageForwardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageForwardIcon, "glaze-message-forward-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MessagePlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessagePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessagePlusIcon, "glaze-message-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MessageOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageOffIcon, "glaze-message-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MessageDotsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageDotsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageDotsIcon, "glaze-message-dots-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MessageQuestionIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageQuestionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageQuestionIcon, "glaze-message-question-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MessageHeartIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageHeartIcon, "glaze-message-heart-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MessageReportIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MessageReportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessageReportIcon, "glaze-message-report-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MoodPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodPlusIcon, "glaze-mood-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MoodHeartIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodHeartIcon, "glaze-mood-heart-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class StickerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<StickerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StickerIcon, "glaze-sticker-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GifIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GifIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GifIcon, "glaze-gif-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HeadsetIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeadsetIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeadsetIcon, "glaze-headset-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RepeatIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RepeatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RepeatIcon, "glaze-repeat-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LiveIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LiveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LiveIcon, "glaze-live-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BroadcastIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BroadcastIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BroadcastIcon, "glaze-broadcast-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RssIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RssIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RssIcon, "glaze-rss-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class NewsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<NewsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NewsIcon, "glaze-news-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SpeakerphoneIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SpeakerphoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SpeakerphoneIcon, "glaze-speakerphone-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MailForwardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailForwardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailForwardIcon, "glaze-mail-forward-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MailPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MailPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MailPlusIcon, "glaze-mail-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PhoneCallIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhoneCallIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhoneCallIcon, "glaze-phone-call-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PhoneOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhoneOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhoneOffIcon, "glaze-phone-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PhoneIncomingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhoneIncomingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhoneIncomingIcon, "glaze-phone-incoming-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PhoneOutgoingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhoneOutgoingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhoneOutgoingIcon, "glaze-phone-outgoing-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class VideoOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<VideoOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VideoOffIcon, "glaze-video-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MicrophoneOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MicrophoneOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MicrophoneOffIcon, "glaze-microphone-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AddressBookIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AddressBookIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AddressBookIcon, "glaze-address-book-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ContactsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ContactsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ContactsIcon, "glaze-contacts-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UserHeartIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserHeartIcon, "glaze-user-heart-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UserStarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UserStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserStarIcon, "glaze-user-star-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UsersMinusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UsersMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UsersMinusIcon, "glaze-users-minus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MoodSadIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodSadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodSadIcon, "glaze-mood-sad-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MoodCryIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodCryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodCryIcon, "glaze-mood-cry-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MoodAngryIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodAngryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodAngryIcon, "glaze-mood-angry-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MoodWinkIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodWinkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodWinkIcon, "glaze-mood-wink-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MoodSurprisedIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodSurprisedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodSurprisedIcon, "glaze-mood-surprised-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MoodEmptyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodEmptyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodEmptyIcon, "glaze-mood-empty-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MoodNeutralIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoodNeutralIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoodNeutralIcon, "glaze-mood-neutral-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HandWaveIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HandWaveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HandWaveIcon, "glaze-hand-wave-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HandStopIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HandStopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HandStopIcon, "glaze-hand-stop-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HandClickIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HandClickIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HandClickIcon, "glaze-hand-click-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AlertOctagonIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlertOctagonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlertOctagonIcon, "glaze-alert-octagon-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Error404Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Error404Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Error404Icon, "glaze-error-404-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ServerOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ServerOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ServerOffIcon, "glaze-server-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlugOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlugOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlugOffIcon, "glaze-plug-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RefreshAlertIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RefreshAlertIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RefreshAlertIcon, "glaze-refresh-alert-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LoaderIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LoaderIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LoaderIcon, "glaze-loader-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Loader2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Loader2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Loader2Icon, "glaze-loader-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ClockPauseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClockPauseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClockPauseIcon, "glaze-clock-pause-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CircleDashedCheckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleDashedCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleDashedCheckIcon, "glaze-circle-dashed-check-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SquareCheckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SquareCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SquareCheckIcon, "glaze-square-check-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SquareXIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SquareXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SquareXIcon, "glaze-square-x-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ExclamationCircleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ExclamationCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ExclamationCircleIcon, "glaze-exclamation-circle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class InfoSquareIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<InfoSquareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InfoSquareIcon, "glaze-info-square-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CircleMinusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleMinusIcon, "glaze-circle-minus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BellPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellPlusIcon, "glaze-bell-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BellCheckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellCheckIcon, "glaze-bell-check-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BellXIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BellXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BellXIcon, "glaze-bell-x-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AlarmSnoozeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlarmSnoozeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlarmSnoozeIcon, "glaze-alarm-snooze-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class StopwatchIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<StopwatchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StopwatchIcon, "glaze-stopwatch-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ProgressIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ProgressIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ProgressIcon, "glaze-progress-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class InboxOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<InboxOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InboxOffIcon, "glaze-inbox-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SearchOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SearchOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SearchOffIcon, "glaze-search-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FolderOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderOffIcon, "glaze-folder-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileOffIcon, "glaze-file-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PhotoOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoOffIcon, "glaze-photo-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CloudOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudOffIcon, "glaze-cloud-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DatabaseOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseOffIcon, "glaze-database-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BoxOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoxOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoxOffIcon, "glaze-box-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CalendarOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarOffIcon, "glaze-calendar-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ListSearchIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListSearchIcon, "glaze-list-search-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GhostIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GhostIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GhostIcon, "glaze-ghost-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TelescopeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TelescopeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TelescopeIcon, "glaze-telescope-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlantIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlantIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlantIcon, "glaze-plant-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MoonStarsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MoonStarsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MoonStarsIcon, "glaze-moon-stars-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlayerStopIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerStopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerStopIcon, "glaze-player-stop-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlayerSkipBackIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerSkipBackIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerSkipBackIcon, "glaze-player-skip-back-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlayerTrackNextIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerTrackNextIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerTrackNextIcon, "glaze-player-track-next-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlayerTrackPrevIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerTrackPrevIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerTrackPrevIcon, "glaze-player-track-prev-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlayerRecordIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerRecordIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerRecordIcon, "glaze-player-record-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlayerEjectIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayerEjectIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayerEjectIcon, "glaze-player-eject-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShuffleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShuffleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShuffleIcon, "glaze-shuffle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class VolumeOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<VolumeOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VolumeOffIcon, "glaze-volume-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Volume2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Volume2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Volume2Icon, "glaze-volume-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Volume3Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Volume3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Volume3Icon, "glaze-volume-3-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlaylistIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlaylistIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlaylistIcon, "glaze-playlist-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlaylistAddIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlaylistAddIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlaylistAddIcon, "glaze-playlist-add-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PodcastIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PodcastIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PodcastIcon, "glaze-podcast-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RadioIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RadioIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RadioIcon, "glaze-radio-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SlideshowIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SlideshowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SlideshowIcon, "glaze-slideshow-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ClosedCaptionIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClosedCaptionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClosedCaptionIcon, "glaze-closed-caption-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PictureInPictureIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PictureInPictureIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PictureInPictureIcon, "glaze-picture-in-picture-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CastIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CastIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CastIcon, "glaze-cast-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MinimizeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MinimizeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MinimizeIcon, "glaze-minimize-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceTvIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceTvIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceTvIcon, "glaze-device-tv-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceSpeakerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceSpeakerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceSpeakerIcon, "glaze-device-speaker-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class VinylIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<VinylIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VinylIcon, "glaze-vinyl-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PhotoPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoPlusIcon, "glaze-photo-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PhotoEditIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoEditIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoEditIcon, "glaze-photo-edit-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PhotoHeartIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoHeartIcon, "glaze-photo-heart-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PhotoSearchIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PhotoSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PhotoSearchIcon, "glaze-photo-search-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AlbumIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlbumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlbumIcon, "glaze-album-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CameraRotateIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CameraRotateIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CameraRotateIcon, "glaze-camera-rotate-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CameraPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CameraPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CameraPlusIcon, "glaze-camera-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ApertureIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ApertureIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ApertureIcon, "glaze-aperture-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class VideoPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<VideoPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VideoPlusIcon, "glaze-video-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ScreenShareIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScreenShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScreenShareIcon, "glaze-screen-share-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RewindBackward10Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RewindBackward10Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RewindBackward10Icon, "glaze-rewind-backward-10-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RewindForward10Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RewindForward10Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RewindForward10Icon, "glaze-rewind-forward-10-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class EqualizerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<EqualizerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EqualizerIcon, "glaze-equalizer-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileZipIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileZipIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileZipIcon, "glaze-file-zip-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileMusicIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileMusicIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileMusicIcon, "glaze-file-music-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileTypePptIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypePptIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypePptIcon, "glaze-file-type-ppt-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileSpreadsheetIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileSpreadsheetIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileSpreadsheetIcon, "glaze-file-spreadsheet-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileTypePdfIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypePdfIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypePdfIcon, "glaze-file-type-pdf-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileTypeDocIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeDocIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeDocIcon, "glaze-file-type-doc-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileTypeCsvIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeCsvIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeCsvIcon, "glaze-file-type-csv-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileTypeJpgIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeJpgIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeJpgIcon, "glaze-file-type-jpg-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileTypeSvgIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeSvgIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeSvgIcon, "glaze-file-type-svg-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileTypeJsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypeJsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypeJsIcon, "glaze-file-type-js-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FilePlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilePlusIcon, "glaze-file-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileUploadIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileUploadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileUploadIcon, "glaze-file-upload-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileDownloadIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileDownloadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileDownloadIcon, "glaze-file-download-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileSearchIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileSearchIcon, "glaze-file-search-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileXIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileXIcon, "glaze-file-x-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileShieldIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileShieldIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileShieldIcon, "glaze-file-shield-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileStarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileStarIcon, "glaze-file-star-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FilePencilIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilePencilIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilePencilIcon, "glaze-file-pencil-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileDiffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileDiffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileDiffIcon, "glaze-file-diff-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileCertificateIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileCertificateIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileCertificateIcon, "glaze-file-certificate-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileReportIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileReportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileReportIcon, "glaze-file-report-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FilesIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FilesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilesIcon, "glaze-files-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FolderOpenIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderOpenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderOpenIcon, "glaze-folder-open-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FolderPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderPlusIcon, "glaze-folder-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FolderShareIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderShareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderShareIcon, "glaze-folder-share-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FolderCogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderCogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderCogIcon, "glaze-folder-cog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FolderStarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderStarIcon, "glaze-folder-star-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FolderUpIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderUpIcon, "glaze-folder-up-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FolderXIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderXIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderXIcon, "glaze-folder-x-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ClipboardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClipboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClipboardIcon, "glaze-clipboard-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ClipboardCopyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClipboardCopyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClipboardCopyIcon, "glaze-clipboard-copy-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ClipboardTextIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClipboardTextIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClipboardTextIcon, "glaze-clipboard-text-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class NotesIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<NotesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NotesIcon, "glaze-notes-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class NotebookIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<NotebookIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NotebookIcon, "glaze-notebook-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Book2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Book2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Book2Icon, "glaze-book-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BooksIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BooksIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BooksIcon, "glaze-books-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CloudLockIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudLockIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudLockIcon, "glaze-cloud-lock-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HardDriveIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HardDriveIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HardDriveIcon, "glaze-hard-drive-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AntennaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AntennaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AntennaIcon, "glaze-antenna-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FolderSearchIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FolderSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FolderSearchIcon, "glaze-folder-search-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileTypePngIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileTypePngIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileTypePngIcon, "glaze-file-type-png-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FileUnknownIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FileUnknownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileUnknownIcon, "glaze-file-unknown-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GitMergeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitMergeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitMergeIcon, "glaze-git-merge-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GitForkIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitForkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitForkIcon, "glaze-git-fork-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GitCompareIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitCompareIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitCompareIcon, "glaze-git-compare-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GitCherryPickIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitCherryPickIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitCherryPickIcon, "glaze-git-cherry-pick-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BracketsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BracketsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BracketsIcon, "glaze-brackets-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BinaryIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BinaryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BinaryIcon, "glaze-binary-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RegexIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RegexIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RegexIcon, "glaze-regex-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class VariableIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<VariableIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VariableIcon, "glaze-variable-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TestPipeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TestPipeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TestPipeIcon, "glaze-test-pipe-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BugOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BugOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BugOffIcon, "glaze-bug-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ListTreeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListTreeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListTreeIcon, "glaze-list-tree-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Terminal2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Terminal2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Terminal2Icon, "glaze-terminal-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SourceCodeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SourceCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SourceCodeIcon, "glaze-source-code-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CodeDotsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CodeDotsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CodeDotsIcon, "glaze-code-dots-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CodePlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CodePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CodePlusIcon, "glaze-code-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GitBranchDeletedIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GitBranchDeletedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GitBranchDeletedIcon, "glaze-git-branch-deleted-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceDesktopCodeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceDesktopCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceDesktopCodeIcon, "glaze-device-desktop-code-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class KeyboardShowIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<KeyboardShowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KeyboardShowIcon, "glaze-keyboard-show-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HttpGetIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HttpGetIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HttpGetIcon, "glaze-http-get-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HttpPostIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HttpPostIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HttpPostIcon, "glaze-http-post-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SchemaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SchemaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SchemaIcon, "glaze-schema-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HierarchyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HierarchyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HierarchyIcon, "glaze-hierarchy-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TopologyStarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TopologyStarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TopologyStarIcon, "glaze-topology-star-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Route2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Route2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Route2Icon, "glaze-route-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BoltOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoltOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoltOffIcon, "glaze-bolt-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LogsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LogsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LogsIcon, "glaze-logs-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class VersionsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<VersionsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VersionsIcon, "glaze-versions-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CloudCodeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudCodeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudCodeIcon, "glaze-cloud-code-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Server2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Server2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Server2Icon, "glaze-server-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DatabaseSearchIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DatabaseSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatabaseSearchIcon, "glaze-database-search-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TableIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TableIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TableIcon, "glaze-table-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TablePlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TablePlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TablePlusIcon, "glaze-table-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class InfinityIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<InfinityIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InfinityIcon, "glaze-infinity-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BoldIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoldIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoldIcon, "glaze-bold-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ItalicIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ItalicIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ItalicIcon, "glaze-italic-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UnderlineIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UnderlineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UnderlineIcon, "glaze-underline-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class StrikethroughIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<StrikethroughIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StrikethroughIcon, "glaze-strikethrough-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HeadingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeadingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeadingIcon, "glaze-heading-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ListIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListIcon, "glaze-list-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ListNumbersIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListNumbersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListNumbersIcon, "glaze-list-numbers-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ListCheckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListCheckIcon, "glaze-list-check-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ListDetailsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListDetailsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListDetailsIcon, "glaze-list-details-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class QuoteIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<QuoteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<QuoteIcon, "glaze-quote-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AlignLeftIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlignLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlignLeftIcon, "glaze-align-left-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AlignCenterIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlignCenterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlignCenterIcon, "glaze-align-center-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AlignRightIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlignRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlignRightIcon, "glaze-align-right-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AlignJustifiedIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlignJustifiedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlignJustifiedIcon, "glaze-align-justified-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class IndentIncreaseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<IndentIncreaseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IndentIncreaseIcon, "glaze-indent-increase-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class IndentDecreaseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<IndentDecreaseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IndentDecreaseIcon, "glaze-indent-decrease-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TextSizeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextSizeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextSizeIcon, "glaze-text-size-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HighlightIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HighlightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HighlightIcon, "glaze-highlight-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ColorPickerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ColorPickerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ColorPickerIcon, "glaze-color-picker-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class EraserIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<EraserIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EraserIcon, "glaze-eraser-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArrowBackUpIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowBackUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowBackUpIcon, "glaze-arrow-back-up-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArrowForwardUpIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowForwardUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowForwardUpIcon, "glaze-arrow-forward-up-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LayersIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayersIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayersIcon, "glaze-layers-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShapesIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShapesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShapesIcon, "glaze-shapes-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LetterCaseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LetterCaseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LetterCaseIcon, "glaze-letter-case-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SeparatorHorizontalIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SeparatorHorizontalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SeparatorHorizontalIcon, "glaze-separator-horizontal-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ClearFormattingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ClearFormattingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ClearFormattingIcon, "glaze-clear-formatting-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ZoomInIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZoomInIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZoomInIcon, "glaze-zoom-in-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ZoomOutIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ZoomOutIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ZoomOutIcon, "glaze-zoom-out-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GridDotsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GridDotsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GridDotsIcon, "glaze-grid-dots-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RulerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RulerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RulerIcon, "glaze-ruler-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PencilPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PencilPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PencilPlusIcon, "glaze-pencil-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PaintIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PaintIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PaintIcon, "glaze-paint-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BucketIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BucketIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BucketIcon, "glaze-bucket-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PenToolIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PenToolIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PenToolIcon, "glaze-pen-tool-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LassoIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LassoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LassoIcon, "glaze-lasso-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MarqueeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MarqueeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MarqueeIcon, "glaze-marquee-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FrameIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FrameIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FrameIcon, "glaze-frame-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BlurIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BlurIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BlurIcon, "glaze-blur-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ContrastIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ContrastIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ContrastIcon, "glaze-contrast-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FlipHorizontalIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FlipHorizontalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlipHorizontalIcon, "glaze-flip-horizontal-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RotateIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RotateIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RotateIcon, "glaze-rotate-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LinkOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LinkOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LinkOffIcon, "glaze-link-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChartDotsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartDotsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartDotsIcon, "glaze-chart-dots-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChartHistogramIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartHistogramIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartHistogramIcon, "glaze-chart-histogram-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChartFunnelIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartFunnelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartFunnelIcon, "glaze-chart-funnel-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChartRadarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartRadarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartRadarIcon, "glaze-chart-radar-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChartBubbleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartBubbleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartBubbleIcon, "glaze-chart-bubble-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ActivityIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ActivityIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ActivityIcon, "glaze-activity-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ReportIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReportIcon, "glaze-report-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ReportAnalyticsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReportAnalyticsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReportAnalyticsIcon, "glaze-report-analytics-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TimelineIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TimelineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TimelineIcon, "glaze-timeline-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChartGridDotsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChartGridDotsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChartGridDotsIcon, "glaze-chart-grid-dots-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Map2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Map2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Map2Icon, "glaze-map-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MapPinsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinsIcon, "glaze-map-pins-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RouteIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RouteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RouteIcon, "glaze-route-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LocationIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LocationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LocationIcon, "glaze-location-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CurrentLocationIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CurrentLocationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CurrentLocationIcon, "glaze-current-location-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GpsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GpsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GpsIcon, "glaze-gps-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DirectionsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DirectionsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DirectionsIcon, "glaze-directions-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RoadIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RoadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RoadIcon, "glaze-road-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TrafficLightsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrafficLightsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrafficLightsIcon, "glaze-traffic-lights-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ParkingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ParkingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ParkingIcon, "glaze-parking-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MapSearchIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapSearchIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapSearchIcon, "glaze-map-search-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MapPinPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinPlusIcon, "glaze-map-pin-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MapPinCheckIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinCheckIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinCheckIcon, "glaze-map-pin-check-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MapPinHeartIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapPinHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapPinHeartIcon, "glaze-map-pin-heart-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArrowGuideIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowGuideIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowGuideIcon, "glaze-arrow-guide-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArrowsSplitIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsSplitIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsSplitIcon, "glaze-arrows-split-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BuildingCommunityIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingCommunityIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingCommunityIcon, "glaze-building-community-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BuildingSkyscraperIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingSkyscraperIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingSkyscraperIcon, "glaze-building-skyscraper-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BusIcon, "glaze-bus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WalkIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WalkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WalkIcon, "glaze-walk-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GasStationIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GasStationIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GasStationIcon, "glaze-gas-station-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChargingPileIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChargingPileIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChargingPileIcon, "glaze-charging-pile-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MotorbikeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MotorbikeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MotorbikeIcon, "glaze-motorbike-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ScooterIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScooterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScooterIcon, "glaze-scooter-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SteeringWheelIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SteeringWheelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SteeringWheelIcon, "glaze-steering-wheel-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlaneDepartureIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlaneDepartureIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlaneDepartureIcon, "glaze-plane-departure-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlaneArrivalIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlaneArrivalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlaneArrivalIcon, "glaze-plane-arrival-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlaneTiltIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlaneTiltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlaneTiltIcon, "glaze-plane-tilt-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LuggageIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LuggageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LuggageIcon, "glaze-luggage-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PassportIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PassportIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PassportIcon, "glaze-passport-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BeachIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BeachIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BeachIcon, "glaze-beach-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TentIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TentIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TentIcon, "glaze-tent-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SailboatIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SailboatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SailboatIcon, "glaze-sailboat-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShipIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShipIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShipIcon, "glaze-ship-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TrainIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrainIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrainIcon, "glaze-train-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TaxiIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TaxiIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaxiIcon, "glaze-taxi-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GlobeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GlobeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GlobeIcon, "glaze-globe-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SightseeingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SightseeingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SightseeingIcon, "glaze-sightseeing-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SwimmingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SwimmingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SwimmingIcon, "glaze-swimming-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AirConditioningIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AirConditioningIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AirConditioningIcon, "glaze-air-conditioning-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BuildingCastleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingCastleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingCastleIcon, "glaze-building-castle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BuildingBridgeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingBridgeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingBridgeIcon, "glaze-building-bridge-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BuildingLighthouseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingLighthouseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingLighthouseIcon, "glaze-building-lighthouse-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BuildingCarouselIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingCarouselIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingCarouselIcon, "glaze-building-carousel-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BuildingCircusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingCircusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingCircusIcon, "glaze-building-circus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PoolIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PoolIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PoolIcon, "glaze-pool-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BedFlatIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BedFlatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BedFlatIcon, "glaze-bed-flat-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CalendarTimeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarTimeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarTimeIcon, "glaze-calendar-time-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WorldPinIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WorldPinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WorldPinIcon, "glaze-world-pin-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BackpackIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BackpackIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BackpackIcon, "glaze-backpack-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BinocularsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BinocularsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BinocularsIcon, "glaze-binoculars-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CamperIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CamperIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CamperIcon, "glaze-camper-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HelicopterIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HelicopterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HelicopterIcon, "glaze-helicopter-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlanetIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlanetIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlanetIcon, "glaze-planet-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AnchorIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AnchorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AnchorIcon, "glaze-anchor-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BusStopIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BusStopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BusStopIcon, "glaze-bus-stop-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MapRouteIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MapRouteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapRouteIcon, "glaze-map-route-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HotelServiceIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HotelServiceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HotelServiceIcon, "glaze-hotel-service-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CarGarageIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CarGarageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CarGarageIcon, "glaze-car-garage-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LicenseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LicenseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LicenseIcon, "glaze-license-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HeartRateMonitorIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartRateMonitorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartRateMonitorIcon, "glaze-heart-rate-monitor-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HeartbeatIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartbeatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartbeatIcon, "glaze-heartbeat-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class StethoscopeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<StethoscopeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StethoscopeIcon, "glaze-stethoscope-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class VaccineIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<VaccineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VaccineIcon, "glaze-vaccine-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FirstAidKitIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FirstAidKitIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FirstAidKitIcon, "glaze-first-aid-kit-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MedicalCrossIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MedicalCrossIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MedicalCrossIcon, "glaze-medical-cross-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ThermometerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ThermometerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ThermometerIcon, "glaze-thermometer-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AmbulanceIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AmbulanceIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AmbulanceIcon, "glaze-ambulance-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HospitalIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HospitalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HospitalIcon, "glaze-hospital-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DentalIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DentalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DentalIcon, "glaze-dental-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class EyeglassIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<EyeglassIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EyeglassIcon, "glaze-eyeglass-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ReportMedicalIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ReportMedicalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ReportMedicalIcon, "glaze-report-medical-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LungsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LungsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LungsIcon, "glaze-lungs-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class VirusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<VirusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VirusIcon, "glaze-virus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PillsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PillsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PillsIcon, "glaze-pills-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PrescriptionIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PrescriptionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PrescriptionIcon, "glaze-prescription-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BandageIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BandageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BandageIcon, "glaze-bandage-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class EmergencyBedIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<EmergencyBedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EmergencyBedIcon, "glaze-emergency-bed-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class NurseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<NurseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NurseIcon, "glaze-nurse-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MassageIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MassageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MassageIcon, "glaze-massage-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MicroscopeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MicroscopeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MicroscopeIcon, "glaze-microscope-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DnaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DnaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DnaIcon, "glaze-dna-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BloodDropIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BloodDropIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BloodDropIcon, "glaze-blood-drop-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WeightIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WeightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WeightIcon, "glaze-weight-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class YogaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<YogaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<YogaIcon, "glaze-yoga-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SleepIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SleepIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SleepIcon, "glaze-sleep-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HeartHandshakeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HeartHandshakeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HeartHandshakeIcon, "glaze-heart-handshake-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WheelchairIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WheelchairIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WheelchairIcon, "glaze-wheelchair-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class EarIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<EarIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EarIcon, "glaze-ear-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BoneIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BoneIcon, "glaze-bone-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BabyCarriageIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BabyCarriageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BabyCarriageIcon, "glaze-baby-carriage-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BabyBottleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BabyBottleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BabyBottleIcon, "glaze-baby-bottle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CalendarHeartIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CalendarHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CalendarHeartIcon, "glaze-calendar-heart-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RunIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RunIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RunIcon, "glaze-run-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BarbellIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BarbellIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BarbellIcon, "glaze-barbell-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class StretchingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<StretchingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StretchingIcon, "glaze-stretching-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BallFootballIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallFootballIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallFootballIcon, "glaze-ball-football-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BallBasketballIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallBasketballIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallBasketballIcon, "glaze-ball-basketball-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BallTennisIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallTennisIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallTennisIcon, "glaze-ball-tennis-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BallBaseballIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallBaseballIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallBaseballIcon, "glaze-ball-baseball-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BallVolleyballIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallVolleyballIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallVolleyballIcon, "glaze-ball-volleyball-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BallAmericanFootballIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallAmericanFootballIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallAmericanFootballIcon, "glaze-ball-american-football-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BallBowlingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BallBowlingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BallBowlingIcon, "glaze-ball-bowling-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GolfIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GolfIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GolfIcon, "glaze-golf-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class KarateIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<KarateIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KarateIcon, "glaze-karate-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TreadmillIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TreadmillIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TreadmillIcon, "glaze-treadmill-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SkateboardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SkateboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SkateboardIcon, "glaze-skateboard-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SkiJumpingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SkiJumpingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SkiJumpingIcon, "glaze-ski-jumping-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class KayakIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<KayakIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<KayakIcon, "glaze-kayak-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlayFootballIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayFootballIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayFootballIcon, "glaze-play-football-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MedalIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MedalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MedalIcon, "glaze-medal-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Medal2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Medal2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Medal2Icon, "glaze-medal-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PodiumIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PodiumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PodiumIcon, "glaze-podium-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TournamentIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TournamentIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TournamentIcon, "glaze-tournament-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ScoreboardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ScoreboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ScoreboardIcon, "glaze-scoreboard-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PingPongIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PingPongIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PingPongIcon, "glaze-ping-pong-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TrekkingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TrekkingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrekkingIcon, "glaze-trekking-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FishHookIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FishHookIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FishHookIcon, "glaze-fish-hook-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AccessibleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AccessibleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AccessibleIcon, "glaze-accessible-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BrailleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BrailleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BrailleIcon, "glaze-braille-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class EarOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<EarOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EarOffIcon, "glaze-ear-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SignLanguageIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SignLanguageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SignLanguageIcon, "glaze-sign-language-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TextRecognitionIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextRecognitionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextRecognitionIcon, "glaze-text-recognition-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Contrast2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Contrast2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Contrast2Icon, "glaze-contrast-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TextIncreaseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextIncreaseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextIncreaseIcon, "glaze-text-increase-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TextDecreaseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TextDecreaseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextDecreaseIcon, "glaze-text-decrease-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class EarScanIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<EarScanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EarScanIcon, "glaze-ear-scan-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LifebuoyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LifebuoyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LifebuoyIcon, "glaze-lifebuoy-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SchoolIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SchoolIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SchoolIcon, "glaze-school-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CertificateIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CertificateIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CertificateIcon, "glaze-certificate-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChalkboardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChalkboardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChalkboardIcon, "glaze-chalkboard-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MathIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MathIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MathIcon, "glaze-math-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AbcIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AbcIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AbcIcon, "glaze-abc-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class QuizIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<QuizIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<QuizIcon, "glaze-quiz-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PencilMinusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PencilMinusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PencilMinusIcon, "glaze-pencil-minus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SchoolBellIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SchoolBellIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SchoolBellIcon, "glaze-school-bell-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RulerMeasureIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RulerMeasureIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RulerMeasureIcon, "glaze-ruler-measure-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TriangleSquareCircleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TriangleSquareCircleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TriangleSquareCircleIcon, "glaze-triangle-square-circle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MathFunctionIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MathFunctionIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MathFunctionIcon, "glaze-math-function-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MathSymbolsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MathSymbolsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MathSymbolsIcon, "glaze-math-symbols-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SumIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SumIcon, "glaze-sum-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MathXyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MathXyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MathXyIcon, "glaze-math-xy-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WritingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WritingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WritingIcon, "glaze-writing-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AlphabetLatinIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AlphabetLatinIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AlphabetLatinIcon, "glaze-alphabet-latin-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LanguageHiraganaIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LanguageHiraganaIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LanguageHiraganaIcon, "glaze-language-hiragana-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BookmarksIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookmarksIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookmarksIcon, "glaze-bookmarks-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BookUploadIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookUploadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookUploadIcon, "glaze-book-upload-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PresentationAnalyticsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PresentationAnalyticsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PresentationAnalyticsIcon, "glaze-presentation-analytics-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GavelIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GavelIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GavelIcon, "glaze-gavel-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CloudStormIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudStormIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudStormIcon, "glaze-cloud-storm-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CloudSnowIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudSnowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudSnowIcon, "glaze-cloud-snow-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CloudFogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudFogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudFogIcon, "glaze-cloud-fog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SunLowIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunLowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunLowIcon, "glaze-sun-low-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TemperatureIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TemperatureIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TemperatureIcon, "glaze-temperature-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TemperatureSunIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TemperatureSunIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TemperatureSunIcon, "glaze-temperature-sun-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TemperatureSnowIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TemperatureSnowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TemperatureSnowIcon, "glaze-temperature-snow-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TemperatureFahrenheitIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TemperatureFahrenheitIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TemperatureFahrenheitIcon, "glaze-temperature-fahrenheit-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SunriseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunriseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunriseIcon, "glaze-sunrise-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SunsetIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunsetIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunsetIcon, "glaze-sunset-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HazeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HazeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HazeIcon, "glaze-haze-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TornadoIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TornadoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TornadoIcon, "glaze-tornado-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CloudBoltIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CloudBoltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CloudBoltIcon, "glaze-cloud-bolt-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UmbrellaClosedIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UmbrellaClosedIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UmbrellaClosedIcon, "glaze-umbrella-closed-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WindsockIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WindsockIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WindsockIcon, "glaze-windsock-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UvIndexIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UvIndexIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UvIndexIcon, "glaze-uv-index-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DropletHalfIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DropletHalfIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DropletHalfIcon, "glaze-droplet-half-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class StormIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<StormIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StormIcon, "glaze-storm-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SnowmanIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SnowmanIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SnowmanIcon, "glaze-snowman-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SunWindIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunWindIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunWindIcon, "glaze-sun-wind-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Moon2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Moon2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Moon2Icon, "glaze-moon-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BurgerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BurgerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BurgerIcon, "glaze-burger-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SaladIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SaladIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SaladIcon, "glaze-salad-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SoupIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SoupIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SoupIcon, "glaze-soup-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BreadIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BreadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BreadIcon, "glaze-bread-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CheeseIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CheeseIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CheeseIcon, "glaze-cheese-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class EggIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<EggIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EggIcon, "glaze-egg-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FishIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FishIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FishIcon, "glaze-fish-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MeatIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MeatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MeatIcon, "glaze-meat-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CarrotIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CarrotIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CarrotIcon, "glaze-carrot-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LemonIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LemonIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LemonIcon, "glaze-lemon-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CherryIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CherryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CherryIcon, "glaze-cherry-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class IceCreamIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<IceCreamIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IceCreamIcon, "glaze-ice-cream-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CakeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CakeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CakeIcon, "glaze-cake-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CupIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CupIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CupIcon, "glaze-cup-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BeerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BeerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BeerIcon, "glaze-beer-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GlassFullIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GlassFullIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GlassFullIcon, "glaze-glass-full-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BottleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BottleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BottleIcon, "glaze-bottle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChefHatIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChefHatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChefHatIcon, "glaze-chef-hat-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ToolsKitchenIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ToolsKitchenIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ToolsKitchenIcon, "glaze-tools-kitchen-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PepperIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PepperIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PepperIcon, "glaze-pepper-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MilkIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MilkIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MilkIcon, "glaze-milk-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CandyIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CandyIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CandyIcon, "glaze-candy-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CookieManIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CookieManIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CookieManIcon, "glaze-cookie-man-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CakeRollIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CakeRollIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CakeRollIcon, "glaze-cake-roll-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AvocadoIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AvocadoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AvocadoIcon, "glaze-avocado-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class MushroomIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<MushroomIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MushroomIcon, "glaze-mushroom-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GrillIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GrillIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GrillIcon, "glaze-grill-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CookerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CookerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CookerIcon, "glaze-cooker-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SausageIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SausageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SausageIcon, "glaze-sausage-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BaguetteIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BaguetteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BaguetteIcon, "glaze-baguette-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LollipopIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LollipopIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LollipopIcon, "glaze-lollipop-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GlassCocktailIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GlassCocktailIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GlassCocktailIcon, "glaze-glass-cocktail-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CupOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CupOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CupOffIcon, "glaze-cup-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class IceSkatingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<IceSkatingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IceSkatingIcon, "glaze-ice-skating-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BuildingStadiumIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingStadiumIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingStadiumIcon, "glaze-building-stadium-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class IceCream2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<IceCream2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<IceCream2Icon, "glaze-ice-cream-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BuildingCottageIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BuildingCottageIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BuildingCottageIcon, "glaze-building-cottage-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChecklistIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChecklistIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChecklistIcon, "glaze-checklist-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CircleNumber1Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleNumber1Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleNumber1Icon, "glaze-circle-number-1-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CircleNumber2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleNumber2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleNumber2Icon, "glaze-circle-number-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CircleNumber3Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleNumber3Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleNumber3Icon, "glaze-circle-number-3-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CircleNumber4Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CircleNumber4Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CircleNumber4Icon, "glaze-circle-number-4-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class StepForwardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<StepForwardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StepForwardIcon, "glaze-step-forward-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class InviteIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<InviteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InviteIcon, "glaze-invite-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PlayCardIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PlayCardIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PlayCardIcon, "glaze-play-card-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WeatherIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WeatherIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WeatherIcon, "glaze-weather-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BrowserIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BrowserIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BrowserIcon, "glaze-browser-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LayoutCardsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutCardsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutCardsIcon, "glaze-layout-cards-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LayoutListIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutListIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutListIcon, "glaze-layout-list-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LayoutGridAddIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutGridAddIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutGridAddIcon, "glaze-layout-grid-add-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class AppWindowIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<AppWindowIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AppWindowIcon, "glaze-app-window-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CategoryIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CategoryIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CategoryIcon, "glaze-category-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CategoryPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CategoryPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CategoryPlusIcon, "glaze-category-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SortAscendingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SortAscendingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SortAscendingIcon, "glaze-sort-ascending-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArrowsSortIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsSortIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsSortIcon, "glaze-arrows-sort-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SelectorIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SelectorIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SelectorIcon, "glaze-selector-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChevronDownIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChevronDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChevronDownIcon, "glaze-chevron-down-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ChevronRightIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ChevronRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ChevronRightIcon, "glaze-chevron-right-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArrowLeftIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowLeftIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowLeftIcon, "glaze-arrow-left-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArrowRightIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowRightIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowRightIcon, "glaze-arrow-right-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArrowUpIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowUpIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowUpIcon, "glaze-arrow-up-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArrowDownIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowDownIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowDownIcon, "glaze-arrow-down-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArrowsMaximizeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsMaximizeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsMaximizeIcon, "glaze-arrows-maximize-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArrowsMinimizeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArrowsMinimizeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArrowsMinimizeIcon, "glaze-arrows-minimize-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RefreshDotIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RefreshDotIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RefreshDotIcon, "glaze-refresh-dot-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DragDropIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DragDropIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DragDropIcon, "glaze-drag-drop-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class GripVerticalIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<GripVerticalIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GripVerticalIcon, "glaze-grip-vertical-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class PinnedOffIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<PinnedOffIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PinnedOffIcon, "glaze-pinned-off-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BookmarkPlusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BookmarkPlusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BookmarkPlusIcon, "glaze-bookmark-plus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceWatchHeartIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceWatchHeartIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceWatchHeartIcon, "glaze-device-watch-heart-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceAirpodsIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceAirpodsIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceAirpodsIcon, "glaze-device-airpods-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceGamepad2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceGamepad2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceGamepad2Icon, "glaze-device-gamepad-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceCameraPhoneIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceCameraPhoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceCameraPhoneIcon, "glaze-device-camera-phone-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceImacIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceImacIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceImacIcon, "glaze-device-imac-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DeviceIpadIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DeviceIpadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DeviceIpadIcon, "glaze-device-ipad-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RouterIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RouterIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RouterIcon, "glaze-router-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class UsbIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<UsbIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UsbIcon, "glaze-usb-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BatteryChargingIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BatteryChargingIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BatteryChargingIcon, "glaze-battery-charging-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Battery1Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Battery1Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Battery1Icon, "glaze-battery-1-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Cpu2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Cpu2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Cpu2Icon, "glaze-cpu-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ServerBoltIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ServerBoltIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ServerBoltIcon, "glaze-server-bolt-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SatelliteIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SatelliteIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SatelliteIcon, "glaze-satellite-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class LampIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LampIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LampIcon, "glaze-lamp-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class Home2Icon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<Home2Icon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Home2Icon, "glaze-home-2-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ArmchairIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ArmchairIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ArmchairIcon, "glaze-armchair-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class BathIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<BathIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BathIcon, "glaze-bath-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WashMachineIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WashMachineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WashMachineIcon, "glaze-wash-machine-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FridgeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FridgeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FridgeIcon, "glaze-fridge-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HangerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HangerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HangerIcon, "glaze-hanger-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class ShoeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ShoeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShoeIcon, "glaze-shoe-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SunglassesIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SunglassesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SunglassesIcon, "glaze-sunglasses-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class HammerIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<HammerIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HammerIcon, "glaze-hammer-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class NeedleThreadIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<NeedleThreadIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NeedleThreadIcon, "glaze-needle-thread-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class DogIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<DogIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DogIcon, "glaze-dog-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CatIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CatIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CatIcon, "glaze-cat-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FishBoneIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FishBoneIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FishBoneIcon, "glaze-fish-bone-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TreeIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TreeIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TreeIcon, "glaze-tree-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class TreesIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TreesIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TreesIcon, "glaze-trees-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class CactusIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<CactusIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CactusIcon, "glaze-cactus-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class FeatherIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<FeatherIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FeatherIcon, "glaze-feather-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class RecycleIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<RecycleIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RecycleIcon, "glaze-recycle-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class SpiderIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SpiderIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SpiderIcon, "glaze-spider-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class WaveSineIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<WaveSineIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WaveSineIcon, "glaze-wave-sine-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class VolcanoIcon extends GlazeIconComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<VolcanoIcon, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VolcanoIcon, "glaze-volcano-icon", never, { "name": { "alias": "name"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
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
