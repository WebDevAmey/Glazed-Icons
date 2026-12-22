<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/message-heart.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
