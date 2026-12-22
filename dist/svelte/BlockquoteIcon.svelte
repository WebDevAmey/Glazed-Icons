<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/blockquote.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
