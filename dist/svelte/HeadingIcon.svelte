<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/heading.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
