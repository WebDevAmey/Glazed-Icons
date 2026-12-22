<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/git-pull-request.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
