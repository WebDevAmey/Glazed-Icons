<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/message-circle-plus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
