<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/strikethrough.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
