<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chef-hat.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
