<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/vacuum-cleaner.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
