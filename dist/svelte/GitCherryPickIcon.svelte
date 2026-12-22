<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/git-cherry-pick.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
