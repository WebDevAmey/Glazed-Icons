<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/phone-outgoing.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
