<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mailbox.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
