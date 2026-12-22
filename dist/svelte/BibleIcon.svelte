<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bible.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
