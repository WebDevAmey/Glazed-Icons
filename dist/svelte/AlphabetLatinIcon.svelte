<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/alphabet-latin.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
