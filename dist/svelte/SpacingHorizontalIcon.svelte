<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/spacing-horizontal.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
