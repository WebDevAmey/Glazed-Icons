<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mail-opened.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
