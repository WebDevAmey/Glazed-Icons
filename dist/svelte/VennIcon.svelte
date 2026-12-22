<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/venn.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
