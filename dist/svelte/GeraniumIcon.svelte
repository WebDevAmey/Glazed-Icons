<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/geranium.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
