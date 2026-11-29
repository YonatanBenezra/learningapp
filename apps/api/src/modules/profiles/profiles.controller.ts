import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import type { AuthenticatedUser } from '../../common/types/authenticated-user';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UpdateProfileMetaDto } from './dto/update-profile-meta.dto';
import { ProgressQuery } from '../progress/dto/progress.query';
import { ProfilesService } from './profiles.service';

@Controller()
export class ProfilesController {
  constructor(private readonly profiles: ProfilesService) {}

  @Public()
  @Get('profiles/:slug')
  getPublic(@Param('slug') slug: string) {
    return this.profiles.getPublic(slug);
  }

  @Get('me/profile/workspace')
  workspace(
    @CurrentUser() user: AuthenticatedUser,
    @Query() query: ProgressQuery,
  ) {
    // The time zone puts the day streak and badges on the same days as the
    // dashboard.
    return this.profiles.getWorkspace(user.id, query.timezone);
  }

  @Patch('me/profile')
  update(
    @CurrentUser() user: AuthenticatedUser,
    @Body() body: UpdateProfileDto,
  ) {
    return this.profiles.update(user.id, body);
  }

  @Patch('me/profile/meta')
  updateMeta(
    @CurrentUser() user: AuthenticatedUser,
    @Body() body: UpdateProfileMetaDto,
  ) {
    return this.profiles.updateMeta(user.id, body);
  }
}
