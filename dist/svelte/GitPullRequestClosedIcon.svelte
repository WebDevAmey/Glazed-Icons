<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/git-pull-request-closed.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
