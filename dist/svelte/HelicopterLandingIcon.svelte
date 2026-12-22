<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/helicopter-landing.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
