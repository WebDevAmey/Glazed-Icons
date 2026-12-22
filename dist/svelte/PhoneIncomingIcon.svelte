<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/phone-incoming.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
