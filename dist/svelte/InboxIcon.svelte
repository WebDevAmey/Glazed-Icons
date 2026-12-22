<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/inbox.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
