<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/relation-many-to-many.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
