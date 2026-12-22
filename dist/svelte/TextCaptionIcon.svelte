<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/text-caption.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
