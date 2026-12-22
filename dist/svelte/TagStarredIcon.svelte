<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/tag-starred.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
