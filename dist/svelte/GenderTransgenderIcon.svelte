<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/gender-transgender.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
