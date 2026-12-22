<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mail-fast.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
