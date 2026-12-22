<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/git-branch-deleted.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
