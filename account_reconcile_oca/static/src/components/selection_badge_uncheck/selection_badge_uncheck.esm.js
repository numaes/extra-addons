import {badgesMany2oneField} from "@web/views/fields/badges_many2one/badges_many2one_field";
import {registry} from "@web/core/registry";

/**
 * [20.0] The core `badges_many2one` widget already lets the user click the
 * selected badge again to clear an optional many2one, which is all this widget
 * used to add on top of the badge selection. The name is kept so that views
 * using it keep working.
 */
registry.category("fields").add("selection_badge_uncheck", badgesMany2oneField);
