<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/moneybag-minus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
