<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mail-cog.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
