<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/settings-automation.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
