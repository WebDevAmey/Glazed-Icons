<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/relation-one-to-many.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
