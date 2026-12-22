<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/phone-x.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
