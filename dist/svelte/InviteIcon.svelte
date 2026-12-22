<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/invite.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
